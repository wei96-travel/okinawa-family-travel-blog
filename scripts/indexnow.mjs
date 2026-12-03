// 把網址送給 IndexNow（Bing、Yandex 等搜尋引擎共用），新文章或大改的文章部署上線後執行。
// 用法：
//   node scripts/indexnow.mjs                       送出上一個 commit 改到的文章
//   node scripts/indexnow.mjs --since <commit>      送出 <commit> 之後改到的文章
//   node scripts/indexnow.mjs blog/slug en/blog/slug ...     指定路徑或完整網址
import { execSync } from "node:child_process";

const HOST = "okinawafamilynotes.com";
const SITE = "https://" + HOST;
const KEY = "629bcbeeb95aae6b5b8890c59ca3ab79";

function changedArticleUrls(range) {
  const out = execSync(`git diff --name-only --diff-filter=AM ${range} -- content/blog content/blog-en`, {
    encoding: "utf8"
  });
  return out
    .split(/\r?\n/)
    .filter((file) => file.endsWith(".md"))
    .map((file) => {
      const slug = file.split("/").pop().replace(/\.md$/, "");
      return file.startsWith("content/blog-en/") ? `${SITE}/en/blog/${slug}` : `${SITE}/blog/${slug}`;
    });
}

const args = process.argv.slice(2);
let urls;
if (args[0] === "--since") {
  if (!args[1]) throw new Error("--since 後面要接 commit");
  urls = changedArticleUrls(`${args[1]} HEAD`);
} else if (args.length > 0) {
  urls = args.map((arg) => (arg.startsWith("http") ? arg : SITE + (arg.startsWith("/") ? arg : "/" + arg)));
} else {
  urls = changedArticleUrls("HEAD~1 HEAD");
}

urls = [...new Set(urls)];
// Git Bash 會把 "/blog/..." 改寫成 Windows 路徑，送出前先擋下格式不對的網址。
const bad = urls.filter((url) => !/^https:\/\/okinawafamilynotes\.com\/[a-z0-9\/-]*$/.test(url));
if (bad.length > 0) {
  console.error("網址格式不對，沒有送出（在 Git Bash 請改用 blog/slug，不要加開頭斜線）：");
  bad.forEach((url) => console.error("  " + url));
  process.exit(1);
}
if (urls.length === 0) {
  console.log("沒有要送出的文章網址。");
  process.exit(0);
}

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `${SITE}/${KEY}.txt`, urlList: urls })
});

console.log(`IndexNow 回應 ${res.status}（200 或 202 代表收到）`);
urls.forEach((url) => console.log("  " + url));
if (res.status !== 200 && res.status !== 202) {
  console.log(await res.text());
  process.exit(1);
}
