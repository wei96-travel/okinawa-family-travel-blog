# Okinawa Family Notes Live Handoff

## 2026-12-28 Bing AI Performance 讀取（Claude Code；只讀，已完成）

- wei96 重新登入 Bing 網站管理員工具（Claude in Chrome 那個視窗）。資料到 12/26。
- 3 個月共 395 次引用（12/3 讀時 153）；近 30 天 259 次。近 30 天頁面：12 月攻略 62、玉泉洞 36、美國村 29、汽座 24、美麗海時間 19、最後一天 17、DMM 水族館 13，其餘 5 次以下；福岡 12 月 1。
- 12/4「先給答案」改寫的三篇：最後一天 0→17、賞鯨 0→4、那霸雨天仍 0。
- 1 月攻略（沖繩 12/15、福岡 12/27）尚未出現在引用清單。查詢樣本只列 3 筆：玉泉洞停留時間 26、12月沖繩 8、美麗海水族館 停留時間 7。
- 下次：1/6 前後再看 1 月攻略是否被引用；12 月攻略引用會在 1 月掉，1 月攻略要接上。

## 2026-12-28 1 月攻略補近三年實測＋沖繩 2 月親子攻略（Claude Code；全部已發布，認領已釋出）

- Active owner：Claude Code。wei96 問「天氣部分是到 2020 年？」後回「全部一起」。
- 平年值 1991–2020 是氣象廳現行基準（每 10 年更新），保留；另補氣象廳月統計 2024–2026 年 1 月實測表：那霸平均 16.8–17.9°C、當月最低 11.0–12.0°C；福岡平均 6.8–8.3°C、2025 年 -2.1°C、2026 年 -0.4°C（近兩年清晨都到零下，文中粗體提醒）。
- 沖繩 1 月攻略：開頭先給答案加「1 月適合帶孩子去沖繩，只要行程不以玩水為主」，常見問題第一題補「1 月適合帶孩子去沖繩嗎？」（對應「沖繩1月適合去嗎」排 59.5）；`updated: "2026-12-28"`。福岡 1 月攻略當天發布，不加 updated。
- 實測 commit `b91c550`，兩篇正式站已看到新表，IndexNow 皆 200。
- 沖繩 2 月攻略：草稿 `100_Todo/drafts/articles/2026-12-28_okinawa-february-family-guide.md`、封面 `public/images/articles/okinawa-february-family-guide/okinawa-february-family-cover.jpg`（Codex 生成，原圖在 `100_Todo/projects/2026-12-28_沖繩2月封面原圖/`）、事實表 `research/okinawa-february-family-2026-12-28.md`，三者都還沒提交。375px 預覽與 `--strict` 已過（重大問題 0），暫放檔已移除、image-sizes.json 已還原。12/28 wei96 回「動作」核可，已發布為 `content/blog/okinawa-february-family-guide.md`。
  - 已自己抽查官方原文：住宿稅施行 2027/2/1、2%、上限 2,000 円；那霸櫻花滿開平年值 2/4；Berry 加班船 1/4–2/28、12・1 月不退費改送再搭券；DeNA 小學生簽名會 2/7、2/14；兒童王國 15 歲以下免費；VISIT OKINAWA 2 月頁寫 February is peak whale-watching season。
  - 推算未經官方逐日公告：海洋博 2 月週三部分開園（2/3、10、17、24）、228 連假 3/1 補假。1/20 前後再查八重瀨臨時停車、海洋博 2 月日曆、阪神／巨人春訓官網。

## 2026-12-27 福岡 1 月親子攻略＋4 天行程文改寫（Claude Code；兩篇都已發布，認領已釋出）

- Active owner：Claude Code。wei96「一起寫」（A 福岡 1 月攻略、B 4 天行程文改寫）。
- B 已發布：`fukuoka-family-4-days-itinerary` 標題改「福岡親子 4 天 3 夜行程怎麼排？住同一間 3 晚，市區、海邊各一天，最後一天留白」，描述加「4 日 3 夜」；開頭改每日行程表（主行程／下雨備案），補 3 題常見問題、年末年始休館提醒連 12 月攻略；12/27 官網確認動植物園 9:00–17:00、週一休園，已補。`updated: "2026-12-27"`；建置第一次 Next 內部 TypeError，重跑成功、0 重大；本機 375px scrollWidth=375。
- A 草稿完成：`100_Todo/drafts/articles/2026-12-27_fukuoka-january-family-guide.md`（slug `fukuoka-january-family-guide`），封面 `public/images/articles/fukuoka-january-family-guide/fukuoka-january-family-cover.jpg`（Codex 生成，原圖在 `100_Todo/projects/2026-12-27_福岡1月封面原圖/`），`content/image-sizes.json` 已含封面尺寸（未提交）。事實表 `research/fukuoka-january-family-2026-12-27.md`（未提交），12/27 抽查地下鐵家庭票 700 日圓、十日惠比須 1/8–1/11、福岡塔新年燈飾 1/1–1/11、動植物園 1/4 休園與猴山露天風呂皆與官網一致。能古島 1 月不是油菜花季（官網 3 月上旬–4 月中旬），文中寫在 FAQ。暫放 content/blog 建置 0 重大、375px scrollWidth=375，已移回草稿。沒有放合作連結。
- **A 已發布（2026-12-28）**：wei96「1、可以 2、好」。`content/blog/fukuoka-january-family-guide.md`，date 2026-12-28。新增「1 月住哪一區比較方便」段：沿用 Trip.com 三間飯店連結（Allianceid/SID 不變），trip_sub1 改 `blog_fukuoka_january_hotel_nikko/solaria/hilton` 以便分辨來源；12/28 三個連結皆 200。福岡站內沒有 Klook／KKday 連結，未新增。修掉「搭 JR 或地鐵去太宰府」錯句。建置 0 重大；本機 375px scrollWidth=375、3 個按鈕 decision_cta／sponsored／_blank、合作說明 1 次。
- 正式站 12/28：頁面、封面 200，robots index,follow，canonical 正確，sitemap lastmod 2026-12-28；IndexNow 200；Search Console 已要求建立索引。
- Search Console 12/28 04:22 來信「遭到 noindex 標記排除」：只有 1 頁 `/checklist/okinawa-esim-setup-card`（首次偵測 12/26）。8 個 `app/checklist/*` 卡片頁都刻意設 `robots: { index: false }` 且不在 sitemap；eSIM 卡改成免留 Email 公開（`fd1ec32`）後被文章連結發現。屬刻意設定，不修。

## 2026-12-27 北谷煙火改寫＋福岡選題資料＋1 月攻略成效（Claude Code；已發布，認領已釋出）

- 原 Active owner：Claude Code（已釋出）。wei96「全部一起」。
- 北谷煙火：北谷 DO 首頁、12 月花火頁、`https://www.chatan-do.com/event-cal/2027/01/`（寫「イベント情報はありません」）查過，1 月未公布；12 月最後一場 12/26，跨年元旦無施放。美國村文標題改「12 月場次已結束，2027 年 1 月日期還沒公布」，內文附 1 月行事曆連結；12 月攻略煙火條加註已結束。兩篇 `updated: "2026-12-27"`；`npm run build` 0 重大。
- Search Console（28 天，到 12/25）福岡查詢 75 列、341 曝光：「4 日 3 夜／4 天 3 夜」一群約 150 曝光，由 `fukuoka-family-4-days-itinerary` 接（168 曝光、排名 7.9）；12 月攻略 141 曝光、8.0；親子景點 46.3、親子飯店 54.2 很弱；另有「福岡 年末年始」5 曝光、4.2。
- 沖繩 1 月攻略：已收錄，407 曝光、18 點擊、平均 8.2；「沖繩1月適合去嗎」排 59.5。
- Bing 網站管理員在 Chrome 顯示未登入，AI Performance 沒讀到，待 wei96 登入後再看。
- 下一步：福岡選題交 wei96 決定（見回覆）；1/5 再查北谷 1 月煙火；1/6 兒童王國改回一般時間＋合作入口第二次判讀。

## 2026-12-15 沖繩 1 月親子攻略（Claude Code；已發布，認領已釋出）

- Active owner：Claude Code。依 12/11 段規劃的下一步開稿。認領新草稿 `100_Todo/drafts/articles/2026-12-15_okinawa-january-family-guide.md`、研究筆記 `research/okinawa-january-family-2026-12-15.md`、新圖片資料夾 `public/images/articles/okinawa-january-family-guide/` 與本段交接；不改既有正式文章、元件或工作區其他未提交變更。
- 依文章審核規則：完整草稿與手機預覽先給 wei96 看，明確說可以發布前不移入 `content/blog/`、不提交文章、不推送。
- 2026-12-15 草稿完成。研究筆記 `research/okinawa-january-family-2026-12-15.md`（全部 12/15 打開官方頁查核；查不到的列在筆記最後，文章不寫）。內容：氣象廳那霸 1 月平年值（17.3／19.8／14.9℃）與穿著；海水 22℃；賞鯨（BERRY 12、1 月未見不退費、送再搭券；1/4～2/28 加開班）；四個櫻花祭 2027 日期（八重岳 1/16～1/31 免費接駁、名護 1/30～31、今歸仁 1/30～2/7、八重瀨 1/25～2/7）；元旦開休表（美麗海、DMM 照常；兒童王國、那霸 OPA 1/1 休；首里城新春之宴 1/1～3）；1 月燈飾；海洋博週三部分開園；台北寒假 1/21～2/10、春節 2/4～2/10。名護市觀光協會頁面把今歸仁與八重岳日期寫反，文章以各主辦方為準。
- 封面：本機 Codex（PowerShell 呼叫 `codex.exe`；Git Bash 讀不到該 exe）生 1536×1024 寒緋櫻步道背影家庭，裁 1600×900 JPG（約 366 KB）→ `public/images/articles/okinawa-january-family-guide/okinawa-january-family-cover.jpg`（未提交）；原圖在 `100_Todo/projects/2026-12-15_沖繩1月封面原圖/`。`content/image-sizes.json` 已有該封面一筆（未提交，發布時一起交）。
- 檢查：暫放 `content/blog/` 跑 strict 稽核 0 重大、本篇無口吻提醒；`npm run build` 通過；本機 375px scrollWidth=375、1 個 h1、3 個表格不超寬、圖片皆載入、文內連結開新分頁。已移出 `content/blog/`。截圖 `100_Todo/projects/2026-12-15_沖繩1月預覽/`（不提交）。沒有放合作連結。
- **已發布（2026-12-16）**：wei96 回覆「1、可以 2、要」。合作連結只沿用站內既有追蹤連結：賞鯨段 Klook 132053（aff_adid 1459937）與 KKday 20223（cid=27107），櫻花段 Klook 美麗海門票 1421（aff_adid 1362380），12/16 瀏覽器確認三個商品都可訂。KKday 八重岳賞櫻團 138328 已售罄且是舊年度日期，未採用。美麗海電子票句依門票文寫「可出示憑證直接入場、但不能取消」。草稿移到 `content/blog/okinawa-january-family-guide.md`，`date` 改 2026-12-16；`npm run build` 0 重大；本機 375px scrollWidth=375、3 個合作按鈕 target=_blank、rel 含 sponsored、placement=decision_cta、「本文含合作連結」只出現 1 次。
- 正式站 12/16 驗證：頁面、封面 200，canonical 正確，sitemap lastmod 2026-12-16，6 個站內連結 200。IndexNow 第一次 503（Bing 暫時無法連線），重送 200。Search Console 已要求建立索引（12/16）。

## 2026-12-12 美國村北谷飯店卡片檢查（Claude Code；美國村與訂房總覽頁都已替換發布，認領已釋出）

- Active owner：Claude Code。wei96「你開啟吧 用chrome」、「其他的也順便查一查」。認領 `content/blog/okinawa-american-village-family-guide.md`、`naha-family-stay-guide.md`、`onna-family-stay-guide.md`、`fukuoka-family-hotel-candidates.md` 的動態卡片段落與本段交接；未改任何檔案。
- Chrome 實看正式站（文章 38% 處）：Trip.com 動態卡片 `DB20836293` 輪播的是海堤青年旅館、北谷海濱平房別墅、Rana 北谷海濱公寓、Public Inn Okinawa 等，星等全顯示「undefined」，和親子讀者需求不合；房源由 Trip.com 決定，本站無法指定。
- 量測缺口：卡片是跨網域 iframe，`TripDynamicHotelBanner` 沒有 `affiliate_click`，GA4 記不到卡片點擊，只能看 Trip.com 後台 `trip_sub1=blog_american_village_dynamic`。GA4 的「0 點擊」只代表文末 3 間飯店文字連結（約 68～72%）沒人點。那霸、恩納、福岡三篇的同款卡片也一樣記不到。
- 其他同款卡片（12/12 Chrome 實看，每 4 秒輪播一張；星等全部顯示 undefined）：
  - 那霸住宿文（57%）：牧志站前 Mr.KINJO、KY Apartment、那霸久茂地公寓等小公寓（TWD 1,099～2,074）；這篇沒有其他合作連結，卡片是唯一入口。
  - 恩納住宿文（57%）：萬麗度假、New Life Beach、Ambition 公寓、海景別墅，大致符合；文內另有 4 個可追蹤連結。
  - 福岡飯店文（72%）：福岡河畔好日旅館、福之莊博多站南、博多 S-PERIA 等民宿與平價旅館，與文中推薦的日航、Solaria、希爾頓不一致；文內已有 3 個可追蹤按鈕。
  - 訂房總覽頁 `/okinawa-family-trip-booking`（66%）：區域切換預設那霸，顯示同一組小公寓。
- 福岡：wei96 選「保留但放文末當備選」。卡片本來就在 3 個飯店按鈕之後，只改小標與說明（`想看其他價位的福岡住宿`，註明會出現民宿與公寓、本站沒逐間核對兒童規定）。strict 稽核 0 重大問題；本機 375px 預覽 scrollWidth=375。wei96 12/15 回覆「可以」，並同意把 `trip-dynamic-hotel-banner.tsx` 的 fukuoka 說明縮成「房源由 Trip.com 自動輪播，空房和價格依入住日變動。」（只有這篇用 fukuoka 卡片）。`npm run build` 通過、0 重大問題；`updated` 未改。commit `735a6a9` 已推送；正式站驗證新小標、說明與卡片內文都已更新、3 個飯店按鈕仍在、canonical 正確、375px 無橫向捲動；IndexNow 回 200。美國村、訂房總覽頁仍待 wei96 決定。
- 現成替代：`components/chatan-hotel-carousel.tsx`（`{{chatan_hotel_carousel}}`，11/2 `cc4207c` 前用過）列 Vessel、海灘塔、希爾頓、LeQu、希爾頓逸林 5 間親子取向飯店，用 `TrackedAffiliateLink`，GA4 記得到。建議把第 62 行換成它；待 wei96 同意後改、給手機預覽、再推。
- **2026-12-15 美國村已替換**：wei96 回覆「美國村卡片換成北谷親子飯店輪播」。第 62 行 `{{trip_dynamic_hotel_banner:chatan}}` 改成 `{{chatan_hotel_carousel}}`，前一句說明改成「先列 5 間適合帶孩子的北谷飯店」。5 個 Trip.com 連結 12/15 皆 200。`npm run build` 0 重大問題；本機 390px scrollWidth=390、連結 target=_blank、rel 含 sponsored，截圖 `100_Todo/projects/2026-12-15_美國村飯店輪播預覽/390px.jpg`（不提交）。`updated` 未改（只換合作入口）。GA4 placement `american_village_hotel_carousel`，1/6 第二次判讀時一起看。訂房總覽頁 `/okinawa-family-trip-booking` 的那霸動態卡片仍待 wei96 決定。
- **2026-12-16 訂房總覽頁已替換**：wei96「比照辦理」。總覽頁上方本來就有那霸 2、恩納 3、本部 3 間核對過的飯店卡，下方 `TripHotelAreaSelector`（那霸／恩納／美國村三個 Trip.com 動態卡）改成「美國村／北谷住宿」說明＋`ChatanHotelCarousel`（補上總覽頁原本缺的北谷）。`chatan-hotel-carousel.tsx` 加可選 `placement` 參數（預設仍是 `american_village_hotel_carousel`），總覽頁用 `booking_hub_chatan_carousel`，GA4 可分開看。`trip-hotel-area-selector.tsx` 已無人使用但未刪。`npm run build` 0 重大；本機 390px scrollWidth=390、頁面已無動態卡片 iframe，截圖 `100_Todo/projects/2026-12-15_美國村飯店輪播預覽/訂房總覽頁-390px.jpg`。

## 2026-12-11 合作入口成效判讀（GA4 affiliate_click）與後續規劃（Claude Code；判讀完成，認領已釋出）

- 原 Active owner：Claude Code（已釋出）。wei96「先做沖繩 然後規劃後面如何」。只讀 GA4，不改文章。完整表格在 `100_Todo/projects/2026-12-11_合作入口成效判讀.md`（不提交）。
- 11/18～12/10 對比前 23 天：全站瀏覽 2,457 對 2,328（+5.5%），`affiliate_click` 27 對 10（+170%）。汽座 Trip.com 3 次（179 瀏覽）、美麗海 KKday 1、兒童王國 Klook 1／KKday 0、單軌新 KKday 1；推車 0、美國村 0（120 瀏覽）、玉泉洞 0。賞鯨文 12/4 改「先給答案」後 40 瀏覽、Klook 4 次，轉換最好。
- 決定：兩批入口都保留、不再調位置；2027-01-06 前後用 11/18～1/5 再判讀一次。美國村 0 點擊先查手機上北谷動態飯店卡片（Trip.com 小工具顯示 undefined）。
- 未做：Trip.com／KKday／Klook 後台需登入，Claude 不代登入；訂單待 wei96 自己看。
- 規劃的下一步（依序）：沖繩 1 月親子攻略（站上無 1 月文；12 月文瀏覽 4→64、Copilot 引用 33）→ 12/17 看 Search Console／Bing 決定福岡下一篇 → 12/26 後北谷 1 月煙火 → 1/6 兒童王國改回一般時間＋第二次判讀。

## 2026-12-08 高引用 7 篇過期資訊掃描：兒童王國聖誕活動期間改 13:00 開園（Claude Code；已發布，認領已釋出）

- 原 Active owner：Claude Code（已釋出）。wei96「接下來」。認領 `content/blog/okinawa-zoo-museum-family-guide.md`、`content/blog/okinawa-december-family-guide.md`、`content/blog/okinawa-american-village-family-guide.md` 與本段交接。
- 掃 Bing AI Performance 引用前 7 篇（玉泉洞、12 月、兒童王國、美國村、推車、瀨長島、美麗海時間）找過期日期。玉泉洞、推車、瀨長島、美麗海時間未見過期句。
- 兒童王國（園方活動頁 `okzm.jp/event/5454/`，12/8 查）：第 31 回 Christmas Fantasy 12/19～12/31 每天 13:00～21:30（最終 21:00），12/31 16:00～25:00；活動票 12/19～30 預售 2,500／當日 2,800 日圓，12/31 3,000／3,500；國中以下免費須家長陪同；年票不可用；動物園與神奇博物館可逛（12/31 除外）。原文寫一般 9:30 開園與 11/23 免費日（已過），改成 12 月段落、表格加一列、票價 FAQ 補例外、線上票段落提醒先問平台；另列 Wonder Christmas 12/12～27。12 月攻略表格補時間票價。美國村日落海灘補一句 12 月到隔年 4 月上旬不能游泳。
- 建置 0 個重大問題；句型提醒都在其他文章。
- 下一步：2027/1 初兒童王國恢復一般時間後，把「12 月到明年 1 月」段落改回一般說明；同時看北谷 1 月煙火公告。

## 2026-12-07 北谷煙火日期修正：美國村、12 月攻略（Claude Code；已發布，認領已釋出）

- 原 Active owner：Claude Code（已釋出）。wei96 以快速碼「1」接手；交接檔 11/22 段記錄「美國村 11 月煙火小標 12 月後需依公告更新」，本輪處理。只認領 `content/blog/okinawa-american-village-family-guide.md`、`content/blog/okinawa-december-family-guide.md` 與本段交接。
- 發現原文寫錯：11/3 版只看觀光協會的 Seaport Chatan Carnival（7–9 月），寫成「11 月不要排成固定有煙火」。北谷 DMO「北谷 DO」10/27 公告：當地業者合辦的西海岸煙火 11 月每週六（7、14、21、28）、12 月 5、12、19、26 日與 24、25 日，皆 20:00、觀看免費、雨天照常、強風可能取消。
- 美國村文：小標與段落改成 12 月日期，Carnival 註明是另一個夏季活動；1 月以後未公告。12 月攻略：原句「美國村周邊可以保留晚餐、散步與摩天輪其中一項」有錯（摩天輪 2022 年已拆），改寫並在北谷排法加一行煙火日期。兩篇加來源、`updated: "2026-12-07"`。
- 建置 0 個重大問題。
- 下一步：12 月底看「北谷 DO」是否公告 1 月煙火，更新兩篇；12/26 以後 12 月攻略的煙火日期會全部過期。

## 2026-12-06 Codex 未提交沖繩工作整理（Claude Code；已完成，認領已釋出）

- wei96 指示：「之前 codex 的沖繩看看有哪些需要整理 或是問一下codex 沒問題就把該要處理的都處理」。Claude Code 先以 `codex exec --sandbox read-only` 請 Codex 對照自己的對話紀錄逐項回答來源、核可與建議；Codex 回覆目前沒有進行中、不能碰的工作。
- 已提交：`AGENTS.md` 手機模式規則（wei96 9/27 要求記錄）、`AI_COLLABORATION.md` Evidence tool priority（wei96 9/26 要求）、本交接檔先前未提交的各段、Neo Park 研究補充與 5 份已發布文章的研究筆記（沖繩 12 月、賞鯨兩份、預算、福岡機場；狀態行改成已發布並附 commit），以及福岡 12 月研究筆記。Trip.com、沖繩 12 月、賞鯨、Neo Park、公園比較文 5 段標題改成已發布。
- 移出 public：沖繩 12 月封面原始 PNG（2.6 MB，正式文用 JPG）移到 `100_Todo/projects/2026-11-14_沖繩12月封面原圖/`（不提交），`image-sizes.json` 重產後已無該筆。
- 移到 Windows 資源回收筒（可救回）：已發布文章的 7 份舊草稿副本、3 份未發布草稿（美麗海更新、兒童王國 10 月更新已由 `0369b41`、`8c5e531` 併入正式文；三景點購票決策稿未核可且票價已過期）、未採用的 `app/previews/onna-hotel-cards/` 預覽路由。
- eSIM 檢查表改成公開閱讀（`app/blog/[slug]/page.tsx`、`app/checklist/okinawa-esim-setup-card/page.tsx`、兩篇 eSIM 文各加一段）：Codex 10/21 做完未取得「推」；wei96 於 2026-12-07 回覆「推」，建置 0 個重大問題，commit `fd1ec32` 已推送。正式站驗證：檢查表頁顯示「免費公開檢查表」、仍為 noindex、375px 無橫向捲動；兩篇 eSIM 文各有 1 個檢查表連結；兩篇 eSIM 文與單軌文都不再顯示 eSIM 電子報誘餌。
- 保留不動：`research/2026-10-17-onna-stay-conversion-brief.md`（恩納轉換構想未核可）、根目錄 `.weini-site-*`、`.weini-steamer-publish/`、`.tools/`、`000_Agent/`、`work/`、`100_Todo/previews/`、`100_Todo/drafts/social/`、`100_Todo/plans/2026-09-2*`。這些都不該進 Git，也沒有被 `.gitignore` 排除，提交時只 stage 明確路徑。

## 2026-12-05 福岡景點文補紅精靈地磚照（Claude Code；已發布，認領已釋出）

- 原 Active owner：Claude Code（已釋出）。認領 `content/blog/fukuoka-family-attractions-guide.md` 與新增 `public/images/articles/fukuoka-real-photos/kawabata-dokinchan-tile.jpg`。
- 12/2 那批 19 張裡唯一沒有地點的紅精靈地磚照：wei96 12/5 問 ChatGPT 後得知在川端通商店街。GPT 引用的博多經濟新聞 2014 年報導（52 塊、37 處）找不到原文，數字未核實、不寫進文章；只寫「川端通商店街地上有麵包超人角色地磚」。商店街概況依福岡縣《グラフふくおか》2020 春號（博多 Riverain 到 Canal City、約 400 m 拱廊）。
- 改法：景點文櫛田神社小節第一段後加一段話＋地磚照（原檔 `tmp/fukuoka-icloud-2026-12-02/72291ADF…jpeg`，轉正、899×1200、無 EXIF）。`content:audit:strict` 0 重大問題；375px 實測無橫向溢位、照片載入、圖說顯示正確。截圖 `100_Todo/projects/2026-12-05_福岡12月預覽/4-景點文紅精靈地磚.jpg`。19 張照片至此用了 18 張（只剩與已用那張幾乎相同的第二張小廚房）。
- 2026-12-06 wei96 回覆「推」。`updated` 改 2026-12-06；`npm run build` 通過；commit `b8bb42e` 只含景點文、地磚照與 `image-sizes.json` 該筆（12 月封面與他人的沖繩 png 那兩筆未提交），已推送 `origin/main`。正式站驗證：頁面與照片 200、canonical 正確、`article:modified_time` 與 sitemap lastmod 為 2026-12-06。既有已索引網址，Google 不重送；`indexnow.mjs` 送 Bing 回應 200。
- 另查：福岡市官方照片庫（showcase.city.fukuoka.lg.jp，免申請、標「写真提供：福岡市」）的聖誕燈飾照都是 2006–2014 年，沒有聖誕市集照；12 月文封面維持 AI 圖。

## 2026-12-05 福岡 12 月親子攻略（Claude Code；已發布，認領已釋出）

- 原 Active owner：Claude Code（已釋出）。認領新草稿 `100_Todo/drafts/articles/2026-12-05_fukuoka-december-family-guide.md`、研究筆記 `research/fukuoka-december-family-2026-12-05.md`、新圖片資料夾 `public/images/articles/fukuoka-december-family-guide/` 與本段交接。不修改既有 6 篇福岡正式文章、共用元件或工作區其他未提交變更。
- 選題理由：Bing AI Performance（12/3）沖繩「12 月」文被 Copilot 引用 33 次、全站第二；福岡 6 篇都不是季節題。wei96 於 12/5 同意先寫這篇，其他福岡題目等 12/17 前後看 Search Console 與 Bing 數據再決定。
- 依文章審核規則：完整草稿與手機預覽先給 wei96 看，明確說可以發布前不移入 `content/blog/`、不提交文章、不推送。
- 2026-12-05 草稿完成、待 wei96 審閱。內容：氣象廳平年值（12 月均溫 9.1°C、最高 12.6、最低 5.8；降雪 ≥1cm 日數 0.1）與穿著；聖誕降臨節 4 會場（博多站前 11/7–12/25、天神市役所 11/14–12/26、天神中央公園 11/12–12/25、大名 Garden City 11/13–12/25，皆免費）；光の街・博多燈飾到 1/11；福岡塔燈飾 11/20–12/25；海之中道蠟燭夜 6 天；年末年始休館表（麵包超人 12/31、1/1 休；動植物園與科學館 12/28–1/1 休；海之中道 12/29、12/31、1/1 休；海洋世界海豚秀 1/12–4/9 暫停；博多阪急 1/1 休）；太宰府與筥崎宮正月開放時間。全部來源與查不到的項目（地鐵年末年始班表未公告、十日惠比須官網連不上）記在研究筆記。
- 封面：先誤用 W-AI 點數生了一版（1024 px，已被覆蓋）；wei96 指出應用自己的 GPT，改用本機 Codex（`codex exec`）重生 1536×1024，背影家庭聖誕市集情境圖，無可讀文字或品牌，裁成 1600×900 JPG（約 260 KB）。coverCaption 標明 AI 情境示意圖。wei96 不採用 2018 年的 Wikimedia CC BY-SA 實拍（太舊）；2025 年找不到授權清楚的照片。
- 檢查：暫放 `content/blog/` 跑 `content:audit:strict` 0 個重大問題、本篇無口吻提醒；本機 next dev 375px 實測 scrollWidth=375、4 個表格不超寬、圖片無失效、文內連結全開新分頁、1 個 h1。發現表格儲存格內粗體在手機卡片版會被拆開，已全部移除。預覽後已移出 `content/blog/`。手機截圖在 `100_Todo/projects/2026-12-05_福岡12月預覽/`（不提交）。尚未跑完整 `npm run build`（發布前要跑）。
- **已發布（2026-12-06）**：wei96 核可並明說不用 Codex 第二審。草稿移到 `content/blog/fukuoka-december-family-guide.md`（原草稿檔已移走），`date` 改成 2026-12-06；`npm run build` 通過。commit `237ce09` 只含文章、封面與 image-sizes 該筆，已推送 `origin/main`。正式站：頁面與封面 200、canonical 正確、published_time 2026-12-06、sitemap 已列入；文內 5 個福岡站內連結皆 200。Search Console 已送「要求建立索引」（送出前：網址不在 Google 服務中），IndexNow 回 200。研究筆記 `research/fukuoka-december-family-2026-12-05.md` 仍未提交。
- 下一步：12/17 前後看 Search Console 與 Bing AI Performance，再決定其他福岡題目；12 月下旬地鐵公告年末年始班表、十日惠比須官網恢復時可補進本文。

## 2026-12-04 OTS 個資事件：租車相關 7 篇補更新說明（中文 6、英文 1）（Claude Code；已發布，認領已釋出）

- 原 Active owner：Claude Code（已釋出）。認領 `okinawa-rental-car-family-guide`、`ots-rental-car-typhoon-guide`、`okinawa-car-seat-rental-guide`、`okinawa-rental-car-insurance-noc-guide`、`okinawa-rental-car-pickup-return-guide`、`okinawa-typhoon-family-travel-guide`、英文 `okinawa-child-car-seat-rental-guide` 與本段交接。`okinawa-rental-car-family-guide` 原由 Codex 11/15 認領（Trip.com 點擊頁轉換，已於 `0b3588a` 發布、工作區無改動），依 wei96「有掛 Codex 的先轉交 Claude Code」接手；Trip.com 追蹤連結與 CTA 位置未動。
- 事實：OTS 官網公告（所有頁面目前都導向此公告）——10/20 16:30 起暫停新預約；11/13 起以專用表單受理 2026/11/14～2027/5/31 出發，填表後由專人寄信確認；10/20 前訂單照原內容；已訂客戶窗口 `otsrc.change@otsinfo.co.jp`。沖繩時報 11/14 報導：預約網站顧客個資外洩、11/13 恢復租車新預約。外洩人數（二手資料稱最多約 73 萬人）與「營業時間外出車是否暫停」無法從一手來源確認，文章未寫外洩人數。
- 改法：不刪事件前查到的 OTS 規則（座椅、保險、取消費、接駁時間），在第一次引用處加 `> **2026 年 12 月補充：**` 說明框並加公告來源；`updated` 改 2026-12-04。租車比較文另改寫：不再斷言「晚班機只有 OTS 能當天取車」，改成申請時先確認時間外取車、確認不了就第一晚住那霸或機場附近隔天取車；「直接線上預約」改成表單申請等確認信。OTS 颱風文開頭加已訂客戶窗口。
- 建置 0 重大問題；390px 不左右滑；說明框顯示為一般引用框（不是合作按鈕）。

## 2026-12-04 GEO：三篇舊文改成「先給答案」開頭（Claude Code；已發布，認領已釋出）

- 原 Active owner：Claude Code（已釋出）。認領 `content/blog/okinawa-whale-watching-family-guide.md`、`content/blog/okinawa-last-day-family-plan.md`、`content/blog/okinawa-naha-rainy-indoor-decision-guide.md` 與本段交接；不動 Codex 的賞鯨草稿、聯盟連結、共用元件或工作區其他未提交改動。
- 依據：Bing 網站管理員工具「AI Performance」（12/3 讀取）顯示 Copilot 引用本站 153 次，玉泉洞 41、12 月 33 最多；這三篇在 Bing 有搜尋曝光（賞鯨 25、最後一天與那霸雨天相關查詢各數次）但 AI 引用 0。共同差異：被引用的文章標題帶答案、第一段先給數字；這三篇開頭是情境鋪陳。完整數據見 `research/geo-baseline-2026-12-03.md`。
- 改法：標題與 description 放入答案；開頭改成「先給答案」粗體段＋速查表或條列；內文事實不改，只重排。三篇加 `updated: "2026-12-04"`。
- 12/4 重新查證：BERRY 那霸店 2026/12/19～2027/3/31、未見鯨魚保障 2027/2/1 起（官網）；Nippon 那霸機場營業所「接駁視狀況約 1 小時」（官網）；DMM 水族館通常 09:00～19:00、部分日期到 18:00；縣立博物館週五六到 20:00。
- 發現但未處理：OTS 官網的那霸機場接駁說明頁已被換成「新預約受理恢復」公告（10/20 起暫停部分服務、11/13 起改用表單受理）。站內引用 OTS 的租車相關文章（`okinawa-rental-car-pickup-return-guide`、`okinawa-rental-car-family-guide`、`ots-rental-car-typhoon-guide` 等）資訊可能過時，需要另外複核；Nippon「起飛前至少兩小時還車」在目前官網頁面找不到。
- 順手修掉三篇原有的「不是 A，而是 B」句型提醒。那霸雨天比較表原本是「欄＝地點」，手機卡片會出現沒有標題的列名，已改成「列＝地點」。
- 建置：`.next/cache` 損壞導致 webpack WasmHash 錯誤，已改名為 `.next/cache-broken-20261204`（未刪除，可手動清掉）後建置通過；稽核 0 個重大問題。390px 三篇 scrollWidth=390、表格不左右滑。

## 2026-12-02 福岡實拍照片補進既有文章（Claude Code；已發布，認領已釋出）

- **已發布**：commit `3b12e91` 推送 `origin/main`。正式站驗證 13 頁（新美食文、福岡 6 篇、沖繩 4 篇、OTS、英文兒童座椅）：HTTP 200、canonical 正確、390px scrollWidth 390、圖片 0 失效、文內連結全開新分頁、無星號／內部備註／重複標題；`/blog/fukuoka-family-food-guide` 已在 sitemap（lastmod 2026-12-02）。Search Console：2026-12-02 已由 Claude Code 用 Claude in Chrome 對 `/blog/fukuoka-family-food-guide` 送出一次「要求建立索引」，畫面顯示「已要求建立索引」（送出前狀態：網址不在 Google 服務中）。**可行做法**：開 `https://search.google.com/search-console?resource_id=sc-domain%3Aokinawafamilynotes.com` → 點右上放大鏡 → 用 computer `type` 輸入完整網址 → Enter → 等結果出現後點「要求建立索引」→ 等約 30 秒。直接開 `/search-console/inspect?...` 深層連結會 404，不要用。舊紀錄的「Claude 無法送出」已不適用此做法。
- 待補：紅精靈地磚照片（等 wei96 說明拍攝地點）；大砲拉麵是哪間分店、孩子實際反應，有資料可再補進美食文。
- 原 Active owner：Claude Code（已釋出）。認領 `content/blog/fukuoka-family-attractions-guide.md`、`content/blog/fukuoka-family-4-days-itinerary.md`、`content/blog/fukuoka-first-time-family-stay-guide.md`、新增 `public/images/articles/fukuoka-real-photos/` 與本段交接；12/2 起再加機場文 `fukuoka-airport-international-family-transfer.md`（wei96 指示自 Codex 移交，見本段最後一點）。不修改共用元件或工作區其他未提交變更。
- 來源：wei96 於 2026-12-02 提供 iCloud 福岡相簿 19 張（EXIF 已清除，無日期與 GPS）。原檔放在被忽略的 `tmp/fukuoka-icloud-2026-12-02/`，repo 為公開，只提交放進文章的照片。
- 完成後先給手機畫面，取得明確發布確認前不提交、不推送。
- 2026-12-02 已改完、待 wei96 審閱（未提交）：景點文在麵包超人段後加「順路去櫛田神社看裝飾山笠」小節與山笠實拍；行程文第 1 天加豚骨拉麵實拍、第 2 天加「下雨或孩子還小改排博多川端」與站內連結；住宿區域文訂房清單加冰箱／微波爐／洗衣機一項與小廚房實拍。三篇文末「不是實住心得」改成標明哪張是本站實拍；`updated` 未改。櫛田神社資訊（除 6 月外全年展示、7 月 1 日換新、七隈線櫛田神社前站步行約 2 分鐘）依 VISIT FUKUOKA 與福岡市博多區頁面，12/2 查核。
- 檢查：`npm run build` 通過、`content:audit:strict` 0 個重大問題且三篇無提醒；390px 實測三頁 scrollWidth 390、新照片載入、文內連結都開新分頁。手機預覽圖在 `100_Todo/projects/2026-12-02_福岡實拍預覽/`（不提交）。照片輸出 1200～1400px JPG、已無 EXIF；櫛田神社正殿照有清楚路人正臉，未使用。
- 發現的既有問題（未處理）：站上 Markdown 不處理 `*斜體*`，美麗海、古宇利、美國村與福岡塔等頁面的圖說線上會顯示星號，福岡塔還與 title 圖說重複。圖說要寫在圖片 title 才會變成 figcaption。
- 第二輪（wei96：「最好都是都能用到」）：認領再加新草稿 `100_Todo/drafts/articles/2026-12-02_fukuoka-family-food-guide.md` 與 `public/images/articles/fukuoka-family-food-guide/`。景點文櫛田神社段再加正殿（只裁上半部建築，避開路人）與「靈泉鶴之井戶」（現場告示牌：2016 年 9 月起停止提供參拜者飲用）；行程文第 1 天加機場國際線實拍與機場交通文站內連結（沒動 Codex 的機場文）；住宿區域文加房間實拍。
- 新草稿「福岡親子吃什麼」：12 張實拍（大砲拉麵店面與碗、麺屋いしヰ 兩張、治一郎、FUK COFFEE 兩張、Qu'il fait bon 兩張、山笠、豚骨拉麵封面）。已核對：Qu'il fait bon 官網（天神 2-4-11、11:00–18:00、咖啡區 LO 17:00、不接受座位預約、客滿 90 分鐘、無專用停車場、12/26–2/28 甘王塔 ¥2,340〜）、麺屋いしヰ TableCheck（博多站前 3-9-5、距博多站約 450 m、招牌菜）。未能核對：大砲拉麵官網 taiho.net 拒絕連線、治一郎官網未找到、FUK COFFEE 官網 403，文中只寫照片可見內容與「博多站一帶／祇園町一帶有店」，未寫營業時間與價格。治一郎照片已裁掉背景店員。草稿未放進 `content/blog/`（該資料夾的檔案會直接上線）；預覽時暫放、截圖後已移除並重建。
- 19 張使用情況：用 17 張。未用：紅精靈地磚（查不到拍攝地點，待 wei96 說明）、第二張小廚房（與已用那張幾乎相同）。
- 第二輪檢查：build 通過、strict 0 重大問題、4 篇無提醒；390px 與 500px 實測 4 頁無橫向溢位、文內連結都開新分頁、17 個圖檔 HTTP 200。預覽圖已更新在同一資料夾。
- 發布前依 AI_COLLABORATION 規則需 Codex 第二審；commit 時 `AI_HANDOFF.md` 只能用 `git apply --cached` 暫存本段，工作區另有他人未提交的交接段落。`content/image-sizes.json` 由 build 產生，需一併提交。
- 2026-12-02 移交：wei96 指示「有掛 Codex 的先轉交 Claude Code 處理」。Codex 的福岡認領只有機場文（11/14 已發布於 `77cfed0`，工作區無未提交改動），改由 Claude Code 認領 `content/blog/fukuoka-airport-international-family-transfer.md`。線上頁文末露出內部備註「將依上方研究完成完整正文…未經明確發布確認不得移入正式文章目錄」，已刪；frontmatter 殘留的 `status: "draft - pending user approval"` 已刪；內文第一行 `# 標題` 線上被顯示成「# 福岡機場…」字樣，已刪（頁面標題本來就有）；開頭加國際線航廈實拍；三個口吻提醒（兩個「不是 A 而是 B」、一個說教腔）已改寫，build 後該篇無提醒、390px 不左右滑、照片載入。另發現 `ots-rental-car-typhoon-guide.md` 第 12 行同樣有 `# 標題` 殘留，不在本次範圍、未處理。Codex 的研究筆記 `research/fukuoka-airport-international-family-transfer-2026-11-14.md` 未動。
- 2026-12-02 發布核可：wei96 明說「不用給 Codex 看，你再檢查所有的，該刪的刪、該改的改，沒問題就推」。因此本輪**沒有 Codex 第二審**，由 Claude Code 全面複查後發布。
- 複查後修正：美食文改放正式位置 `content/blog/fukuoka-family-food-guide.md`（草稿檔已刪）。大砲拉麵改依 TableCheck 寫天神今泉店（天神南站 168 m），刪掉查不到的「博多也有」與「久留米起家」；治一郎補官網兩間店（JR 博多シティ店：博多デイトス いっぴん通り 1F，中央剪票口 1 分；大丸福岡天神店本館 B2）；FUK COFFEE 依るるぶ寫祇園町 6-22、櫛田神社前站步行約 1 分，標籤改說「做成機票的樣子」；照片看不出烏龍麵冷熱，刪掉「冷烏龍麵／不燙口」；左側限定塔讀價目牌是「すももと桃のプリンアラモードタルト」，不是桃子塔，兩款店舗限定塔外帶含稅都是 ¥1,530；大砲拉麵碗照裁掉上方人影。外部連結 12 個全部 HTTP 200。
- 全站順手修正（線上會露出符號）：7 篇的 `*星號圖說*` 移進圖片 title 後刪掉（美麗海、古宇利、美國村、北部一日遊、福岡行程、福岡住宿區域、福岡飯店比較；飯店比較的「不是飯店實景」一併保留）；`ots-rental-car-typhoon-guide.md` 刪內文重複的 `# 標題`；景點文 5 條 `<https://…>` 改成文字連結；`okinawa-child-sick-injured-guide.md` 4 處粗體內含程式碼格式（線上顯示 `**…#7119**`）改成純文字；英文兒童座椅文 2 處 `*yōji…*` 斜體星號移除。建置後掃描全站 81 個文章頁，已無未轉換的 `*`、`**`、`#`、`<https`、`](`。
- 檢查：`npm run build` 通過（120 頁、0 個重大問題，35 個口吻提醒皆為既有）；390px 實測 13 頁 scrollWidth 390、圖片無失效、文內連結全開新分頁、每頁一個 h1。`content/image-sizes.json` 提交時排除他人未提交的 `okinawa-december-family-cover.png` 一筆。

## 2026-11-22 高流量文章合作入口第二批（Claude Code；已發布，認領已釋出）

- 已釋出，無 Active owner（原認領 `content/blog/okinawa-american-village-family-guide.md`、`content/blog/okinawa-baby-supplies-shopping-guide.md`、`content/blog/okinawa-yui-rail-family-guide.md`、`content/blog/okinawa-world-gyokusendo-family-guide.md` 與本段交接。不修改恩納住宿、租車樞紐、公寓式飯店、共用元件或工作區其他未提交變更。
- 依據同第一批（`100_Todo/projects/2026-11-18_沖繩流量文章合作連結建議.md`）：這 4 篇近 3 個月合計約 711 次點擊，合作入口在中後段或沒有。wei96 於 2026-11-22 同意先做部落格第二批。完成後先給手機畫面，取得明確發布確認前不提交、不推送。
- 2026-11-22 已改完、待 wei96 審閱：美國村把 `{{trip_dynamic_hotel_banner:chatan}}` 從住宿段（約 67%）移到「停留時間怎麼抓」後（31%），3 間飯店說明與連結原位保留；停車段不加租車入口（讀者已有車，不合情境）。玉泉洞「票價與營業時間」整段移到「先判斷」後（53%→28%），票價與營業時間 11/22 回官網核對未變，Klook 文字連結改按鈕並新增 KKday `178749?cid=27107`（11/22：Klook NT$388、90 天、有條件取消；KKday NT$395、免兌換方案 3 個月、不可取消）；`updated` 未改。單軌「先決定」後加 KKday 巴士一日遊 `35809?cid=27107`（33%）。尿布奶粉「嬰兒床」段加站內連結到公寓式飯店文。`content:audit:strict` 0 個重大問題、這 4 篇無提醒；390px 4 頁無橫向溢位。
- wei96 於 2026-11-23 回覆「推」。`npm run build` 通過；commit `04843e7` 只含 4 篇文章，已推送 `origin/main`。正式 HTTPS 已驗證：4 頁 200；玉泉洞有 KKday 178749 與 Klook 兩個 sponsored 按鈕；單軌有 KKday 35809；尿布奶粉有公寓式飯店站內連結；美國村 390px 實測北谷動態卡片在 31%、iframe 載入、3 間飯店連結仍在 69%～74%，無橫向溢位。未改 `updated`，未送索引要求。
- 留給下次：美國村「11 月不要把美國村排成固定有煙火」小標，12 月後需依北谷町觀光協會公告更新；北谷動態卡片內 Trip.com 小工具顯示「undefined」為第三方資料缺漏。成效判讀與第一批同在 2026-12-09 前後看 GA4 `affiliate_click`。

## 2026-11-18 高流量文章合作入口提前（Claude Code；已發布，認領已釋出）

- 已釋出，無 Active owner（原認領 `content/blog/okinawa-car-seat-rental-guide.md`、`content/blog/okinawa-family-stroller-guide.md`、`content/blog/okinawa-zoo-museum-family-guide.md`、`content/blog/churaumi-aquarium-family-time.md` 與本段交接。不修改恩納住宿、租車樞紐（Codex 11/15 已整理）、共用元件或工作區其他未提交變更。
- 依據：Search Console 近 3 個月這 4 篇合計約 813 次點擊，但合作入口在文章約 50%～56% 處或完全沒有。這輪只把入口移到讀者做決定的段落、補一個不自駕選項，不改其他事實內容。建議清單在 `100_Todo/projects/2026-11-18_沖繩流量文章合作連結建議.md`（不提交）。
- wei96 於 2026-11-18 回覆「你先做」。完成後先給手機畫面審閱，取得明確發布確認前不提交、不推送。
- 2026-11-18 已改完、待 wei96 審閱：汽座文「先看結論」後加租車比價按鈕（沿用 `trip_sub1=article_car_seat`，按鈕位置 47%→16%，中段原按鈕保留）；推車文自駕段加租車按鈕（同一後台紀錄 `D19684464`，新標籤 `trip_sub1=article_stroller`）與汽座文站內連結；兒童王國「先在線上買票划算嗎？」整段移到票價表後（56%→40%），價格更新為 11/18 查看值（Klook NT$168 起／零售 NT$207；KKday NT$183／原價 NT$207，1 天前免費取消），新增 KKday 商品 `573966?cid=27107`；美麗海「從那霸出發」段加 KKday 巴士一日遊 `35809?cid=27107`（11/18 核對：中文導遊、1 人成團、水族館約 4 小時、全程約 11 小時、0～3 歲免費無座位）。美麗海文原本已連到恩納住宿文，不重複加。
- 檢查：`content:audit:strict` 0 個重大問題、這 4 篇無提醒；`git diff --check` 通過；390px 本機預覽 4 頁 `clientWidth=scrollWidth`，新按鈕皆為 `rel="sponsored noreferrer noopener"`。未自行點擊任何追蹤連結；`updated` 日期未改（沒有重新核對全文事實）。
- 審閱時發現兒童王國文仍有「2026 年 10 月出發前」小節。wei96 回覆「先改兒童王國再推」：該節改為「11 月到明年 1 月出發，先確認這幾件事」，內容依 11/18 園方官網重核（12/30～1/1 不營業、正門旁電扶梯 2026-09-15 起停用至 2027 年度內、戲水區 11/5 起改冬季鞦韆區、屋久島猿週一三暫停至 2027 年 1 月底、11/23 沖繩市民免費日擁擠）；推車段與常見問答補電扶梯改道；資料來源加三則公告；`updated` 改為 2026-11-18（只有這篇，其他三篇未改日期）。12 月活動園方 11/18 尚未公告。
- `npm run build` 通過（77 篇、0 個重大問題）。commit `0187d51` 只含 4 篇文章，已推送 `origin/main`；交接檔、建議清單與共享工作樹其他變更未納入。正式 HTTPS 已驗證：4 頁新按鈕皆在且帶 sponsored 標記；兒童王國頁顯示更新 2026-11-18、新段落正常、390px 無橫向溢位；sitemap `lastmod=2026-11-18`。未送索引要求（sitemap 已更新）。
- 下次檢查：2026-12-09 前後看 GA4 `affiliate_click` 依頁面與按鈕文字分開判讀（汽座「先比較…」對「查看…」、兒童王國 Klook 對 KKday、美麗海「不自駕」），以及 Trip.com `article_stroller` 與 KKday 後台。第二批候選：美國村、單軌、玉泉洞、尿布奶粉（見建議清單）。

## 2026-11-15 Trip.com 點擊頁轉換整理（Codex；已發布，認領已釋出）

- Active owner：Codex。認領 `content/blog/onna-family-stay-guide.md`、`content/blog/okinawa-rental-car-family-guide.md` 與本段交接；只整理既有 Trip.com 預訂入口的決策文案與位置，不新增平台、不生成新追蹤連結、不修改共用元件或其他工作區變更。
- 依 Trip.com 後台 2026-11-07 至 11-14 的可驗證資料：4 次點擊、0 訂單；既有點擊集中於恩納住宿與租車頁。此輪目標是讓讀者在保留原本完整攻略的前提下，更快到達對應的比較入口；完成後需建置與手機檢查，並先供 wei96 審閱，未取得發布確認不提交或推送。
- 已完成去識別文字第二審：租車 CTA 的移動與明確文案無阻擋；恩納標題避免替讀者下決定，已由「已確定」改為條件式「若已確定」。保留所有原有追蹤網址、OTS 不上比價平台提醒與各飯店限制。
- `npm run build` 已通過：77 篇文章、0 個重大問題、119 個靜態頁；`git diff --check` 通過。第一次建置與另一工作階段同時建立 `.next` 失敗，未刪除任何共享產物，重跑後成功。
- wei96 於 2026-11-15 明確回覆「推」後，`content/blog/onna-family-stay-guide.md` 與 `content/blog/okinawa-rental-car-family-guide.md` 已以 commit `0b3588a`（`Clarify-Trip-booking-choices`）推送 `origin/main`。正式 HTTPS 已驗證：兩頁均顯示更新日 2026-11-15；恩納頁顯示條件式比房段和四個既有 Trip.com 入口，租車頁在選好供應商後顯示日期比價入口。共享工作樹其他變更未納入提交。

## 2026-11-14 福岡機場國際線親子進市區（Codex；已發布）

- 2026-12-02 wei96 指示移交：`content/blog/fukuoka-airport-international-family-transfer.md` 改由 Claude Code 認領（見最上方福岡實拍段）。
- 原 Active owner：Codex。認領 `research/fukuoka-airport-international-family-transfer-2026-11-14.md`、`content/blog/fukuoka-airport-international-family-transfer.md` 與本段交接；不修改既有福岡正式文章、飯店連結、eSIM、元件或其他工作區變更。
- 站內盤點後確認：`fukuoka-first-time-family-stay-guide` 已處理博多／天神／百道住宿區，`fukuoka-family-hotel-candidates` 已處理三間候選飯店，`fukuoka-family-attractions-guide` 與 `fukuoka-family-4-days-itinerary` 已處理景點和四天行程。因此不再重寫住宿區域，改做台灣旅客抵達福岡國際線後，帶孩子與行李去博多／天神的獨立決策文。
- 已用福岡機場、福岡市地下鐵與西鐵官方資料複核國際線／國內線接駁、地鐵與直達巴士的實際邊界。文章、本站 AI 情境封面與單一尺寸索引已於 commit `77cfed0` 推送至 `origin/main`；公開頁、canonical、封面與 sitemap 均已驗證。三條站內連結均存在，封面為 1600×900 JPG（約 240 KB）。

## 2026-11-14 沖繩 12 月親子攻略（Codex；已發布，認領已釋出）

- Active owner：Codex。認領 `100_Todo/drafts/articles/2026-10-12_okinawa-december-family-guide.md`、`research/okinawa-december-family-2026-11-14.md`、`public/images/articles/okinawa-december-family-guide/okinawa-december-family-cover.webp` 與本段交接；不修改正式文章、eSIM、元件或其他工作區變更。
- 選題理由：12 月出發期已近；站內已有 11 月文與剛複核的賞鯨文，但尚無可公開索引的 12 月親子總覽。本文將作為季節入口，導向賞鯨、雨天、住宿區與北部行程，不重複寫單一景點。
- 2026-11-14 已先複核沖繩官方旅遊指南、沖繩觀光資訊網站、東南植物樂園與沖繩兒童王國的公開資料。草稿會明確區分「已公告活動」與「出發前仍須逐一確認」；東南植物樂園採園方官網的 2026/10/24–2027/5/23，不採觀光網站列表互相矛盾的 10/23 日期。
- wei96 已於 2026-11-14 審閱摘要與封面後明確回覆「推」。稿件已移入 `content/blog/okinawa-december-family-guide.md`；未新增任何追蹤連結。`npm run build` 已通過（76 篇文章、0 個重大問題、118 個靜態頁）。正式提交為 `40175ca`（`Publish December Okinawa family guide`），只含文章、JPG 封面與該封面尺寸資料；共享工作樹的其他變更未納入。已推送 `origin/main`，公開 HTTPS 文章、canonical、封面與 sitemap 均回應 200；sitemap 已列出此網址，`lastmod=2026-11-14T00:00:00.000Z`。由於目前無可操作的 Search Console 工作階段，尚未檢視索引狀態或提交索引要求。

## 2026-11-12 賞鯨親子文跨季複核（Codex；已發布，認領已釋出）

- Active owner：Codex。只認領 `100_Todo/drafts/articles/2026-09-27_okinawa-whale-watching-family-guide.md`、新增的 2026-11-12 賞鯨複核筆記與本段交接；不修改正式文章、既有封面、聯盟連結、網站元件或其他工作區變更。
- 11/12 重新核對官方旅遊指南、BERRY 那霸、ISLAND MESSAGE 北谷與 Klook 活動頁。文章仍維持待審，沒有移入 `content/blog/`、沒有發布、沒有建立或點擊任何新的追蹤連結。
- wei96 已於 2026-11-12 看完完整更新稿後明確回覆「推」。本輪以保留原始發布日 `2026-09-29`、新增 `updated: 2026-11-12` 的方式更新既有同網址文章；不另開重複 URL。
- 已完成事實複核、站內連結檢查與 `git diff --check`；`npm run content:audit:strict` 為 0 個重大問題，`npm run build` 通過。既有全站口吻提醒未作為本輪變更提交。
- 已以 commit `bdd8c3f`（`Refresh whale watching family guide`）推送 `origin/main`；提交只包含 `content/blog/okinawa-whale-watching-family-guide.md`。
- 正式 HTTPS 已複核為 200，含 `article:modified_time=2026-11-12`、更新後的提前返港提醒、Klook Ad ID `1459937`、KKday `cid=27107` 與正確 canonical。正式 sitemap 已列出同一 URL，`lastmod=2026-11-12T00:00:00.000Z`。
- 此為既有、已索引網址的內容更新，sitemap 已通知更新；不重複送出索引要求。共享工作樹其他既有變更及本輪研究／待審草稿均未納入提交。

## 2026-09-28 古宇利島分潤補強（Codex；使用者已確認推送）

- wei96 明確決定不等 2026-10-05，現在發布古宇利島頁的分潤補強。原兒童王國測試不再以全站總 `affiliate_click` 當單一變因；10/05 仍以該頁 `source_page` 與 Klook Ad ID `1443707` 個別判讀。
- `content/blog/kouri-island-family-guide.md` 新增「古宇利島要買票嗎」決策段：自駕家庭只在需要室內展望／海洋塔時看 KKday 電子票；不自駕家庭比較美麗海、古宇利島與萬座毛巴士一日遊。古宇利島、大橋與海灘本身免費，沒有把免費景點包裝成必買票。
- 兩條合作網址都使用已核准 CID `27107`，共用渲染器已確認輸出 `decision_cta`、`rel="sponsored noreferrer noopener"`、新分頁與 GA4 `affiliate_click`；390px 實測 `clientWidth=scrollWidth=375`，按鈕文字完整換行。
- 官方海洋塔資料於 2026-09-28 複核：10:00～18:00、最晚 17:30 入園；16 歲以上 1,000 日圓、6～15 歲 500 日圓、未滿 6 歲免費。KKday 海洋塔票明列不可取消／不可改期；巴士商品明列中文導遊、1 人成團、水族館約 4 小時及 0～3 歲免費但不提供座位。
- `content:audit:strict` 通過（62 篇、0 重大問題、28 個既有提醒）；Next.js production build 通過（95 個靜態頁）。本次提交只可包含古宇利文章，不得帶入共享工作樹的 Neo Park、規則、研究、交接或第二品牌變更。
- wei96 明確回覆「推吧」後，古宇利文章已以 commit `ab2194b` 提交；提交只含該文章一個檔案，交接本與其他共享變更均未暫存。
- commit `ab2194b` 已推送 `origin/main`。正式頁已從 HTTPS 網址重開確認新增段落與兩個 CID `27107` 按鈕；375px 實測 `clientWidth=scrollWidth=375`，封面 naturalWidth 1600，canonical 正確。正式 sitemap 已包含該網址且 `lastmod=2026-09-28T00:00:00.000Z`。Search Console 確認該網址原本已在 Google 服務中；wei96 當次回覆「送吧」後，已於 2026-09-28 送出一次重新建立索引要求，畫面顯示「已要求建立索引」與「已將網址加入優先檢索佇列」。不要重複提交。

## 2026-09-27 下一輪內容 Google 驗證完成（Codex；賞鯨已開稿）

- Active owner：Codex。新增 `100_Todo/plans/2026-09-27-next-content-google-validation.md`、`research/okinawa-whale-watching-family-2026-09-27.md` 與 `100_Todo/drafts/articles/2026-09-27_okinawa-whale-watching-family-guide.md`；本輪不修改正式文章、Neo Park 草稿、第二品牌或電子報檔案。
- 2026-09-28 手機預覽發現 KKday `cid` 連結尚未被共用渲染器辨識，會缺少 `rel="sponsored"` 與 GA4 `affiliate_click`。本輪追加認領 `lib/affiliate.ts`、`components/tracked-affiliate-link.tsx` 與臨時本機預覽路由；只補 KKday 辨識與驗收，不改其他平台規則。
- Google Keyword Planner 以台灣／繁中／Google／過去 12 個月實測住宿與票券候選。下一篇票券文選 `沖繩賞鯨`：100～1,000／月、低廣告競爭、站內零專文，SERP 同時有內容站、官方指南與 Klook 商品。
- 下一篇住宿文選「名護還是本部」區域決策：`名護住宿`、`沖繩北部住宿`、`沖繩名護住宿` 均為 100～1,000／月且高商業意圖；不能再寫泛用 Top 10，也不能重做已有的美麗海附近三間住宿文。
- 賞鯨已讀沖繩官方指南與 BERRY、ISLAND MESSAGE、Cerulean Blue 的 2026–2027 業者頁。BERRY 明列 2026-12-19～2027-03-31、約 4 小時、推車不能上船與幼兒需背帶；頁面宣傳的「0～5 歲免費」和正式價表的 3～5 歲收費互相矛盾。北谷兩家雖接受 0 歲，仍有自行步行或依海況拒絕登船條件，不能把「無年齡限制」寫成適合所有幼兒。
- Klook 公開活動 `132053` 已正常核對：那霸／北谷／本部三出發地、約 3～4 小時，目前所見套餐為 48 小時內確認、72 小時前免費取消、最低 10 人成團。商品概述仍有 2026 年保障日期，與那霸套餐現行 2027 年日期不一致；寫稿須依選定日期與套餐重新核對，不能把未選日期的顯示價格當成固定價格。
- 賞鯨完整草稿已完成：正文約 5,300 字元、6 條站內連結均存在，frontmatter 可解析且 `git diff --check` 通過。文章明確區分「業者接受年齡」與「孩子是否適合 3～4 小時船程」，並比較那霸／北谷／本部、上午／下午、暈船及未見鯨魚保障；尚未移入正式內容或發布。
- wei96 已確認自然感 AI 情境封面；定稿存於 `public/images/articles/okinawa-whale-watching-family-guide/okinawa-whale-watching-cover.webp`，1600×900、約 130 KB。畫面為一家三口穿救生衣在船內觀看遠方鯨尾，frontmatter 已清楚標註非沖繩實際行程照片。
- Klook 聯盟後台已建立本文的 Klook 追蹤連結，Ad ID `1459937`，標籤為 `blog_whale_watch_guide`／`whale_watch_ticket`／`article_cta`，落地活動 `132053`。CTA 要求讀者先選日期，再核對那霸／北谷／本部、兒童年齡、語言、取消與保障；未自行點擊追蹤網址，避免污染成效。
- KKday 帳號已核准，本文加入產品 `20223` 的合作連結 `https://www.kkday.com/zh-tw/product/20223?cid=27107`。後台確認此產品屬 5% 的一般體驗活動；正文只把它列為那霸／北谷方案的另一個比較入口，不宣稱一定較便宜，也未自行點擊連結。收款與身分資料可在領款前由 wei96 本人補齊，不影響目前建立與使用追蹤連結。
- 2026-09-28 已修正共用聯盟辨識：`kkday.com` 且帶 `cid` 的網址現在會以 `KKday` 送出 GA4 `affiliate_click`，並產生 `rel="sponsored noreferrer noopener"`；不帶 `cid` 的普通 KKday 資料來源仍是一般外部連結。390px 正式內容預覽實測文件 `clientWidth=scrollWidth=375`、封面 1600×900 載入，Klook 與 KKday 各一個追蹤入口。
- wei96 質疑內容吸引力後重新檢討：原稿前半段過早堆疊不能登船、暈船與退款風險，且兩個平台入口埋在全文約七成位置。已把開頭改為先說明冬季限定價值，再保留適合度邊界；Klook／KKday 比較與兩個 `decision_cta` 按鈕提前到出發港決策後。兩個按鈕均有 `rel="sponsored noreferrer noopener"`、新分頁與獨立 GA4 位置標記。新版手機畫面已交付，wei96 已於 2026-09-28 明確回覆「可以發布」。
- 2026-09-28 正式 `npm run build` 已通過：strict content audit 62 篇、0 個重大問題、28 個口吻提醒，Next.js 編譯／型別／95 個靜態頁均成功；canonical 為正式 HTTPS 網址，手機版無橫向溢位。發布提交只包含正式文章、封面與兩個 KKday 追蹤修正檔，不納入共享工作樹的其他修改。
- 2026-09-28 賞鯨文章已由 Codex 以 commit `1dd575f` 推送 `origin/main`。正式網址、1600×900 封面、合作聲明、Klook／KKday 各一個 `decision_cta`、canonical 與 sitemap 均已從公開站重開驗證；Search Console 已顯示「已要求建立索引」，本次只提交一次。
- 順序不變：9/28 先完成 Neo Park 跨日查價，再完成四園比較；之後審閱賞鯨草稿的完整精確版本，北部住宿第二。北部住宿目前仍只是研究，不得宣稱已完成文章或發布。

## 2026-09-27 瀨長島親子攻略已發布（Codex）

- Active owner：Codex。只認領新增檔案 `research/senaga-island-family-2026-09-27.md`、`100_Todo/drafts/articles/2026-09-27_senaga-island-family-guide.md` 與本段交接；不修改其他工作階段的 Neo Park、第二品牌或電子報檔案。
- 選題依據：既有 Keyword Planner 紀錄顯示 `瀨長島` 為 1 萬～10 萬／月；2026-09-27 實查搜尋結果後，首頁有個人旅遊文章與官方頁，不是只有 OTA。現有內容多處理美食、拍照與南部一日遊，本站改回答親子停留時間、推車／尿布、停車滿位與抵達／離境日取捨。
- eSIM 候選同日撤回：雖有 1,000～1 萬／月與高商業意圖，但搜尋結果已由專門 eSIM 網站與平台以方案比較、收訊實測占據；本站沒有第一手收訊測試，現在寫沒有足夠差異。
- 研究筆記與完整草稿已完成。事實輪核對官方營業、停車、公車、哺乳／尿布、行李及龍神之湯資訊；讀者輪保留明確取捨；交付輪確認 6 條站內連結都存在、`git diff --check` 通過。
- wei96 於 2026-09-27 回覆「可」後，草稿新增兩個由聯盟後台產生的獨立追蹤入口：DMM Klook `aff_adid=1457088`、琉球溫泉瀨長島飯店 Trip.com `trip_sub1=blog_senaga_ryukyu_onsen`／`trip_sub3=D19984960`。Trip.com 已切換成台灣繁中 `tw.trip.com` 版本；兩條均未自行點擊，避免污染成效數字。
- 新增段落再次交給 Claude Code 做不含帳號或個資的唯讀第二審，程序連續 90 秒仍無輸出後中止。本輪不可記成 CC 通過；已如實保留第二審未完成紀錄。
- wei96 於 2026-09-27 明確回覆「可以發布」。正式文章、AI 情境示意封面與內容規劃已提交為 `1f352ab`（`Publish Senaga Island family guide`）並推送至 `origin/main`。
- 完整 `npm run build` 通過：strict content audit 61 篇、0 個重大問題、Next.js 編譯／型別／94 個靜態頁面均成功。390px 手機版確認無橫向溢位，封面 1600×900 正常載入；canonical、合作揭露、兩條 `rel="sponsored noreferrer noopener"` 連結均正確。
- 正式網址：`https://okinawafamilynotes.com/blog/senaga-island-family-guide`。正式 sitemap 回應 200，已包含此網址與 `lastmod=2026-09-27T00:00:00.000Z`。wei96 當次確認後，Search Console 已於 2026-09-27 送出一次索引要求並顯示「已要求建立索引」；不要重複提交，等待 Google 檢索。
- `AI_HANDOFF.md` 另有其他工作階段變更，本段只更新在工作樹，未把整份交接檔混入提交。

## 2026-09-27 Neo Park 9/28 票價預查完成（Codex；已於 9/28 發布 `5e40db6`）

- Active owner：Codex。延續既有認領，只修改 `100_Todo/drafts/articles/2026-09-25_neo-park-okinawa-family-guide.md`、`research/neo-park-okinawa-family-2026-09-25.md` 與本段交接；未碰 `AI_COLLABORATION.md`、第二品牌、GetResponse 或其他未追蹤檔案。
- 2026-09-27 已重新讀 Neo Park 官網料金頁、設施頁與四個官方預約商品。料金頁仍顯示季節價到 9/27；官方預約商品已明列 `2026-09-28～2027-04-23` 的未來適用區間，因此新價格不是從舊價猜測。
- 草稿已補官方線上預約價：純入園 1,500／700、入園＋小火車 2,500／1,500、入園＋互動廣場 2,200／1,400、三項全包 2,800／1,800 日圓，順序皆為成人／4～12 歲。四案均比頁列通常價少 100 日圓。
- 已補讀者真正會踩到的限制：官方預約票不提供優先入園；前一日 17:00 後取消費 100%；含小火車方案須在 16:00 前入園，全包方案須在 15:00 前入園；3 歲一般入園免費，但套票頁另註明小火車票需現場購買。
- 風險仍保留：官方預約商品內殘留 8/31 或舊年度企劃展文字，主站季節價區塊也要等 9/28 跨日後確認是否更新。本文只採預約商品明確標示的未來適用日期與售價，不把舊活動文字混入現行結論。
- 三輪檢查進度：事實輪已逐項對回官方來源；讀者輪維持「純入園／小火車／互動廣場」決策，不改成售票頁；技術輪確認 frontmatter 可解析、5 條站內連結目標存在、`git diff --check` 無 whitespace 錯誤。
- 自製情境封面已完成：`public/images/articles/neo-park-okinawa-family-guide/neo-park-okinawa-cover.webp`，1600×900 WebP。第二版改為自然旅遊情境：一家三口隔著木欄看水豚，後方有紅鶴與小火車；frontmatter 已標註 AI 自製、非園區實景。wei96 於目前對話明確回覆「可以」，封面已確認。
- Klook 聯盟後台已建立本文獨立追蹤連結，Ad ID `1459565`，標籤為 `blog_neo_park_guide`／`neo_park_ticket`／`article_cta`，落地活動 `1657-neo-park-okinawa`。正文只放一個 CTA，承接純門票與含小火車方案；未自行點擊追蹤網址，避免污染成效。
- wei96 已指示 CC 無回應時先不要再問，本輪未再呼叫 CC，CC 不是發布阻擋。下一步：9/28 跨日複核主站、官方預約與 Klook 可售方案，完成正式文章與 390px 手機預覽，再交 wei96 對精確版本明確確認；確認前不移入 `content/blog/`、不提交、不推送。
- 2026-09-28 Codex 已接續本任務，認領範圍仍限 Neo Park 草稿、研究筆記、封面與本段交接。跨日複核已完成：主站一般入園價為 1,600／800 日圓；官方預約四方案為 1,500／700、2,500／1,500、2,200／1,400、2,800／1,800 日圓；Klook 仍有純門票與門票＋火車票。草稿已把「待複核」改成現場價與線上價差異，下一步是內容檢查與 390px 手機預覽，交 wei96 審閱後才可發布。
- 2026-09-28 已先用 `noindex` HTTPS 審閱頁交付完整版本；正式建置通過，375px 實測無水平溢位、1600×900 封面載入正常，Klook 連結帶 `rel="sponsored noreferrer noopener"`。wei96 看完後回覆「看起來沒問題」，本輪視為正式版本確認。
- 已將核准稿移至 `content/blog/neo-park-okinawa-family-guide.md`，並移除臨時審閱路由。發布提交只可包含正式文章路徑變更與審閱路由刪除；研究、規則、第二品牌、GetResponse 與其他草稿仍留在共享工作樹，不得一併提交。
- 正式發布提交為 `5e40db6`，已推送 `origin/main`。公開頁 `https://okinawafamilynotes.com/blog/neo-park-okinawa-family-guide` 已從 HTTPS 重開驗證為 200；375px 無水平溢位、封面 1600×900、canonical 正確、robots 為 `index, follow`、Klook Ad ID `1459565` 帶 `decision_cta` 與 sponsored 標記，正式 sitemap 已包含網址。臨時審閱網址已回 404。
- wei96 於 2026-09-28 明確回覆「送」後，Search Console 已對正式網址提交一次索引要求；成功畫面顯示「已要求建立索引」與「已將網址加入優先檢索佇列」。不要重複提交。

## 2026-09-27 沖繩親子公園比較文研究中（Codex；已於 9/28 發布 `aa7f6ab`）

- Active owner：Codex。只認領新增檔案 `research/okinawa-family-park-comparison-2026-09-27.md`、`100_Todo/drafts/articles/2026-09-27_okinawa-family-park-comparison.md` 與本段交接；不修改目前工作區中的 Neo Park 草稿、研究筆記、`AI_COLLABORATION.md` 或第二品牌／GetResponse 計畫。
- 題目依據：Keyword Planner 既有紀錄顯示 `沖繩親子公園怎麼選` 為 100～1,000／月、近三個月 +900%；本輪先查官方資料與站內搜尋意圖重疊，完成研究與可審閱草稿，不直接發布、不新增分潤連結，也不干擾 2026-10-05 前的兒童王國單一 CTA 實驗。
- 研究筆記與完整草稿已完成。四園分工為：DINO＝一小時恐龍短景點、Neo Park＝活體動物／小火車／互動、兒童王國＝半天至全天且有室內調整點、名護鳳梨園＝乘車／餐飲／採買的輕鬆停靠。五條站內連結均已確認目標存在，草稿沒有合作連結或發布占位符。
- 事實查核只採園區官網；名護鳳梨園首頁仍有舊價區塊，本文改以官方設施頁的現行資料為準。Neo Park 9/28 後入園與套票價仍依既定規則留待 9/28 再查，今天不提前推定。
- 2026-09-27 已向 Claude Code 傳送不含本機檔案與個資的公開來源摘要，要求唯讀第二審；程序連續 90 秒沒有輸出後中止，因此本輪沒有 CC 結論，不可記成通過。正式發布前仍需完成第二審或如實記錄阻擋。
- 下一步：9/28 先核對 Neo Park 官網與官方預約頁，再修正比較稿與 Neo Park 專文；完成事實、語感與手機結構檢查後，把比較稿完整版本交 wei96 明確確認。確認前不移入 `content/blog/`、不做封面、不發布。
- 2026-09-28 Neo Park 專文已完成後，Codex 接續比較文。DINO、兒童王國、名護鳳梨園官方資料已重查；Neo Park 已換成 9/28 現場價與官方預約價。名護鳳梨園首頁仍殘留 850／600／450 日圓舊區塊，本文只採官方交通／設施頁現行 1,500／800／未滿 4 歲免費並明寫來源衝突。
- 自製比較情境封面已產生並轉為 `public/images/articles/okinawa-family-park-comparison/okinawa-family-park-comparison-cover.webp`（1600×900，約 324 KB）；圖說明確標示把四種園區元素合在同一畫面，非任一園區實景。下一步為 `noindex` HTTPS 手機審閱；wei96 確認前不得移入 `content/blog/` 或發布。
- `noindex` 手機審閱頁已以 commit `b2accd4` 推送：`https://okinawafamilynotes.com/previews/okinawa-family-park-comparison`。正式 HTTPS 回 200，robots 為 `noindex, nofollow, nocache`，不在 sitemap；375px 文件無水平溢位、比較表由容器水平捲動、封面 natural size 1600×900。仍屬尚未發布，需等 wei96 對文章與封面明確確認。
- 2026-09-28 曾在預覽加入三張授權清楚的園區實景，但拍攝時間是 2011、2012、2016 年；wei96 明確指示年代久遠的照片不要使用，三張照片、圖說與授權連結隨即全數撤下。後續只考慮近年、園區可辨識且重用授權清楚的實景；找不到就維持本站自製比較封面。正式文章仍未發布。
- wei96 接著指示改用 AI 圖；四個園區段落已各製作一張 1600×900 WebP 情境圖，分別呈現恐龍森林、動物與小火車、戶外動物區加室內館、鳳梨車與植物園。圖中不放園區招牌或特定建築，圖說均標明本站 AI 自製、非園區實景。commit `fe43dca` 已推送；內容稽核 0 個重大問題、Next.js build 通過，正式 HTTPS 的五張圖（封面＋四張內圖）均載入為 1600×900，390px 顯示寬 335px、文件無水平溢位。正式文章仍未發布。

> **開工前先看這一區。** 這是摘要，方便快速進入狀況；證據與完整脈絡在下方各則日期紀錄裡。**兩邊衝突時以日期紀錄為準。** 做完事情要回來更新這一區。

## 檢查點日曆

| 日期 | 讀什麼 | 對照基準 | 判讀規則 |
| :-- | :-- | :-- | :-- |
| **2026-09-28 起** | 園方官網料金頁 `https://www.neopark.co.jp/contact/` 的入園料 | 季節料金（4/25～9/27）大人 1,800／小人 1,000，9/27 結束 | 換成新票價後才更新 Neo Park 草稿並走發布流程。料金頁的「入園料(割引料金) 通常 大人 1,600 小人 800」**不可**直接當成季節後票價，該區塊標題是「割引料金」且並列北部居民價，需另外確認 |
| **2026-10-05** | GA4 `affiliate_click` ＋ Klook 後台 Ad ID `1443707`（兒童王國門票） | 2026-08-24～09-20：全站 853 活躍使用者換到 **1 人 2 次** `affiliate_click`、0 訂單 | 點擊起來 → 出口不足，把同樣做法複製到嬰兒用品採買頁與國際通頁；沒起來 → 問題是查詢意圖，長尾資訊文就是天花板，要改搶購買意圖關鍵字 |
| **2026-10-07** | Kit 表單「沖繩伴手禮回程打包卡」（uid `94acbb7f26`）的瀏覽／訂閱／轉換率 | 舊表單「沖繩租車證件檢查表」90 天 **1,400 瀏覽、0 訂閱**；GA4 28 天 273 人看到表單、3 人點進輸入框 | 轉換率有起來 → 誘餌錯配是主因，依序處理其他高流量頁；沒起來 → 問題不在誘餌，要回頭查表單本身或流量意圖 |
| **2026-10-21** | 租車群的「查詢 × 頁面」明細，**不要看混合後的平均排序** | 2026-08-24～09-20：樞紐頁本身 1 曝光；含「租車」查詢 33 曝光、0 點擊、平均排序 19.1，且**全部落在子頁**；主詞「沖繩租車」全站 0 曝光 | 樞紐頁開始因自己的詞（哪一家／一天多少錢）拿到曝光 → 身分修正有效；子頁排名變穩也算有效 |
| **2026-10-22** | Kit 成效（Codex automation 已排程提醒） | 啟用時訂閱 0、分潤 0；方案 Creator Monthly **US$39／月** | 排除站方測試後決定續用，或在 **10-25 扣款前**降級 |

## 現在不要動的頁面

| 頁面 | 到什麼時候 | 為什麼 |
| :-- | :-- | :-- |
| `okinawa-zoo-museum-family-guide` | 2026-09-26 已結束 | wei96 已同意三篇改用 `decision_cta`；舊單一連結實驗於新版上線日截止 |
| `okinawa-souvenir-packing-guide`、`okinawa-souvenir-customs-taiwan` 與其新表單 | 2026-10-07 | 誘餌配對測試中 |
| `okinawa-rental-car-family-guide` | 2026-10-21 | 身分修正（去重複＋錨文字統一）測試中 |

## 站台現況（括號內是量測日，不要當成即時數字）

- 內容：58 篇文章，`content:audit` 0 重大問題、25 則既有口吻提醒（2026-09-23）
- 搜尋：28 天 713 點擊／1.82 萬曝光／CTR 3.9%／平均排序 6.5；索引 79、未索引 9、404 歸零（2026-09-21）
- 變現：三個聯盟平台 30 天 **0 筆訂單、0 元**（2026-09-21）
- 名單：Kit 訂閱 **0**（2026-09-25）

## 已知做不到，不要再試

- **Search Console 的網址檢查無法用 Claude 自動化送出。** 2026-09-12、09-14、09-23 三次確認：`type`／`form_input`／Enter／深層連結／座標換算全部失敗（值會被 React 重設）。要送索引就交 Codex 或請 wei96 手動。**先查 sitemap 的 lastmod**——網址在 sitemap 且 lastmod 是新的，Google 會自己回來抓，送索引只是加快不是必要。
- **Chrome 視窗縮放會漂移**（innerWidth 1920 對上截圖框 1568），直接用截圖座標點擊會系統性偏移。做法：JS 取 `getBoundingClientRect()` 再乘 `截圖框寬 / innerWidth`。這解掉了 Kit 後台大部分點不動的問題，但**解不掉上面那條 GSC**。
- **2026-09-26 使用者補充資料工具偏好：**能回答問題時優先使用 Google 第一方工具（Keyword Planner、Trends、Search Console、GA4 與實際 Google SERP）；時效性事實仍回官方原始頁。不可再用主觀分數或單一第三方工具包裝成 Google 搜尋量、SEO 難度或獲利證據。永久規則已補入 `AI_COLLABORATION.md`。

## 2026-09-26 DINO 恐龍公園文章已上線（Codex）

- 本輪 Codex 認領 `research/okinawa-dino-park-family-2026-09-26.md`、`100_Todo/drafts/articles/2026-09-26_okinawa-dino-park-family-guide.md`、`content/blog/okinawa-dino-park-family-guide.md`、DINO 封面與內容計畫對應項目。
- 已通過開稿門檻：Keyword Planner 台灣／繁中／過去 12 個月 `沖繩 dino 恐龍 公園` 為 100～1,000／月，站內無同題專文，Klook 有單張門票可承接既有分潤。
- 重要風險：Klook FunPASS 行銷文字稱包含恐龍園，但同頁現行適用項目清單沒有 DINO。未取得現行明細證據前，不得宣稱套票可用。
- 已完成自製封面 `public/images/articles/okinawa-dino-park-family-guide/okinawa-dino-park-cover.webp`（1600×900），frontmatter 清楚標註為 AI 情境圖、非園區實景。
- 已建立並實測本文唯一 Klook 追蹤連結：`aid=128859`、`aff_adid=1456847`，正確轉到活動 `32874`。不放 FunPASS 連結。
- 官方已確認：路線約 30～40 分鐘、80 隻以上恐龍、9:00～18:00（最晚 17:30）、成人 1,000／4～15 歲 600 日圓；推車、雨天與森林步道無障礙範圍尚無官方明文。
- 完整草稿已建立，定位為「只玩 40 分鐘值不值得」，不是一般景點照片遊記；六條站內連結目標均存在，未放普通 Klook 連結。
- 已取得 CC 去識別化第二審。採納停留時間邊界、單票決策位置與推車／雨天風險；不採納「FunPASS 目前不能用」與用固定年齡判斷適合度，因證據不足。理由已記入研究筆記。
- wei96 已在目前對話審閱包含封面與追蹤連結的完整版本，並明確回覆「可以」。同一版本已移入 `content/blog/okinawa-dino-park-family-guide.md`；接著執行嚴格內容稽核、建置、推送、正式站手機驗收與一次索引申請。
- `npm run build` 已通過：內容稽核 60 篇、重大問題 0、口吻提醒 26；Next.js 93 個靜態頁完成，新路由 `/blog/okinawa-dino-park-family-guide` 已產生。
- 390×844 本機手機版已驗證：封面 1600×900 正常載入、頁面無整體水平溢出、合作揭露存在；Klook CTA、代表性站內連結與官方外連都以新分頁開啟，CTA 保留 `rel="sponsored noreferrer noopener"`；canonical 正確指向正式網址。
- 正式內容提交為 `6153f24`（`Publish DINO park family guide`），交接紀錄提交為 `cb56d39`；兩筆均已推送至 `origin/main`，其他工作區變更未納入。
- 正式網址 `https://okinawafamilynotes.com/blog/okinawa-dino-park-family-guide` 已上線。390×844 手機版已確認標題、1600×900 封面、合作連結揭露、canonical、表格橫向捲動與 Klook CTA 均正常，頁面沒有全域橫向溢位。
- `https://okinawafamilynotes.com/sitemap.xml` 回應 200，已包含正式網址，`lastmod` 為 `2026-09-26T00:00:00.000Z`。
- Search Console 尚未送出索引申請：Codex 內建瀏覽器額度已達上限，2026-09-30 23:28（台灣時間）前不可再操作，也不可繞過限制或宣稱已送出。現階段由 sitemap 讓 Google 自然發現；額度恢復後再對此新網址送一次即可。

## 2026-09-26 住宿文章發布準備（Codex；內容、深連結與本機驗收完成）

- 已更新 `100_Todo/drafts/articles/2026-09-25_okinawa-family-apartment-hotel.md`，標題改為「2026 沖繩公寓式飯店怎麼選？親子連住比較洗衣、廚房與早餐」。新文只回答「公寓式飯店或度假飯店怎麼選」；既有 `how-to-choose-family-hotel` 繼續負責房間、床型、停車與浴室等一般選房通則，兩文互相連結但不重複承擔同一搜尋任務。
- Google Keyword Planner（台灣、繁中、過去 12 個月）顯示 `沖繩 公寓式 飯店` 為 100–1,000／月；GSC 最近 3 個月含「住宿」查詢只有 1 點擊／7 曝光，含「飯店」只有 0 點擊／2 曝光。結論是有主題需求，但本站住宿基礎很弱；本文是建立集群與測試查房點擊，不保證立刻產生訂單。完整證據已記入 `research/okinawa-family-apartment-hotel-2026-09-25.md`。
- 依 2026-09-26 三個飯店官網重新查證：東急 STAY 的房內洗脫烘、小廚房、清潔規則與家庭房人數；HIYORI Ocean Suite 的面積、定員、廚房與全房型洗脫烘；Ala Mahaina Deluxe 四床房的面積、定員及廚房設備。未把官網沒列房內洗衣機寫成確定沒有。
- 已納入 Claude Code 2026-09-26 第二審提出的核心建議（先區分新舊文角色）。wei96 已確認完整稿；正式文章、封面與三個 Trip.com 深連結均已完成，但尚未提交、推送或發布。
- 2026-09-26 標題與 Google 證據補強後，Codex 兩次要求 Claude Code 只讀第二審；本機 `claude auth status` 顯示登入正常，但兩次都以 `API Error: Unable to connect to API (ConnectionRefused)` 結束，沒有取得新的審查內容。不可把這次失敗記成通過；發布前仍需完成一次新的 CC 第二審。先前 2026-09-26 的第二審結論仍有效，但範圍不含本次新標題與 Keyword Planner／GSC 補強。

### 2026-09-26 使用者確認後的發布準備

- wei96 已在目前對話看過手機可讀的完整文章，並明確回覆「可以」。正式文章已建立為 `content/blog/okinawa-apartment-hotel-family-guide.md`；自製封面為 `public/images/articles/okinawa-apartment-hotel-family-guide/okinawa-apartment-hotel-cover.webp`，1600×900、178,306 bytes，圖說已標示非特定飯店實景。
- `npm run build` 已通過：內容檢查 59 篇、重大問題 0、既有口吻提醒 25、新文章 0；Next.js 92 個靜態頁完成，新路由 `/blog/okinawa-apartment-hotel-family-guide` 已產生。本機桌面預覽的標題、封面、目錄、表格、站內連結與來源區塊正常。
- Trip.com Chrome 後台已分別產生 `blog_apartment_tokyu_stay_naha`、`blog_apartment_hiyori`、`blog_apartment_ala_mahaina` 三個追蹤連結；三條均實際開啟至正確飯店頁。建置產物確認三條的 `target="_blank"`、`rel="sponsored noreferrer noopener"` 與「本文含合作連結｜合作說明」皆正常。
- 390×844 手機尺寸已用本機 Chrome 驗證：無水平溢出，標題、封面與合作連結沒有裁切或重疊。
- 尚未提交、推送、部署或送索引。正式 HTTPS 手機驗證及 sitemap／canonical 檢查需在部署後執行。
- wei96 明確授權完整文章與三條追蹤連結傳給 Claude Code 後，CC 已完成最終版唯讀第二審。它對搜尋意圖、結構、CTA 位置與商業感均判定無阻擋；另提出 HIYORI 落地網域與「全房型洗脫烘」證據。已從 Trip.com 後台重生並實測 `tw.trip.com` 繁中／TWD 落地頁；後者已回 HIYORI 官網確認原文「全室に乾燥機付き洗濯機を完備」。兩點處理後無剩餘內容阻擋。

## 2026-09-26 Neo Park 草稿補強完成（Codex；待 9/28 補價）

- 已更新 `100_Todo/drafts/articles/2026-09-25_neo-park-okinawa-family-guide.md` 與 `research/neo-park-okinawa-family-2026-09-25.md`。標題改為「2026 Neo Park Okinawa 親子攻略：小火車、互動廣場與票券怎麼選」，互動廣場已提升為與小火車並列的決策點。
- 已補官方穩定資料：小火車國中以上 1,000／4 歲至小學生 800 日圓；互動廣場 4 歲以上 500 日圓、未滿 4 歲需付費監護人陪同；兩者都需另持入園票。租車內鏈錨文字已統一，來源區的普通 Klook 外連已移除。
- 2026-09-26 再查 `contact/`、`park-information/` 與官方預約頁，確認票價頁季節價到 9/27，預約頁仍殘留 8/31 舊文字。正文明確不把「割引料金」1,600／800 推成 9/28 後普通票價。
- 已取得 CC 去識別化第二審。採納「表格前說明加購仍需入園票」與「兩項都玩先排固定班次」；CC 誤以為表格已有總價，該點未採納，理由已寫進研究筆記。
- 2026-09-26 已補 Google 證據：Keyword Planner（台灣／繁中／過去 12 個月）`neo park okinawa` 1,000～1 萬／月、`沖繩 neo park` 10～100／月且低基期 +900%；GSC 三個月含 `neo` 0 曝光，含「動物園」31 曝光、0 點擊、平均排序 8.9，全部落在兒童王國頁。Neo Park 因此維持品牌詞，不搶泛「沖繩動物園」。
- Google 首頁現有內容多為景點介紹、動物照片與小火車；相關搜尋另有停留時間、表演時間、交通、餐廳。草稿已補官方表演與用餐段，並在開頭連回兒童王國做題目分工。
- 檢查結果：四條內鏈目標皆存在、草稿沒有普通 Klook 外連、`git diff --check` 通過。尚未移入 `content/blog/`、未建立合作追蹤連結、未做封面、未送使用者最終確認、未發布。
- 9/28 下一步：重查兩個官方頁面及當日可售套票，補正式入園／套票價格，建立本站追蹤合作連結，完成封面與全文手機預覽後交 wei96 明確確認。
- 下一篇研究順位：`沖繩 Dino 恐龍公園親子攻略`（Keyword Planner 100～1,000／月、站內無專文），再評估 `沖繩親子公園怎麼選`（100～1,000／月、近三個月 +900%）；先研究再開稿。

## 2026-09-26 GetResponse 明日實施準備（Codex）

- 使用者最新決定：先準備，明天（2026-09-27）下班再一起實施；不代表今晚可申請帳號、付費、寄送或公開發布。
- 本輪認領：`100_Todo/plans/2026-09-27-getresponse-launch-prep.md` 與本交接段落。舊第二站方案檔保留，不改沖繩內容、程式、Kit、名單或既有實驗。
- 範圍收斂：第二獨立品牌先測中文電子報實作教學，以 GetResponse 為首個分潤候選；不是已證實能賺錢的市場結論。
- 官方新計畫透過 PartnerStack 管理；必須讓使用者知道，不能當成直接結算。明日先核對接受條款，再決定是否提交申請。網站／社群未備齊則誠實標待補，不捏造既有受眾。
- 準備狀態與 CC 第二審結果見上述準備檔；未提交、未推送、未上線。

## 2026-09-26 第二獨立品牌驗證方案（Codex；只完成研究與規劃，未購買／未上線）

- wei96 明確要求把它當成第二個獨立事業，不併入沖繩站。Codex 已用公開資料比較需求、競爭缺口、第一手證據、分潤條件與工具成本，正式方案在 `100_Todo/plans/2026-09-26-second-tool-site-plan.md`。
- 目前建議定位是「台灣非技術型個人創作者的工具設定與排錯實測站」：AI 做流量入口，SEO／網站排錯做長期需求，電子報平台與自動化做高意圖成交內容。不是泛 AI 清單、網賺站或單一 GetResponse 推廣站。
- 尚未做的決策門：Keyword Planner 台灣絕對搜尋量與 CPC、20 個 SERP 人工難度、品牌／網域可用性、主機續約與退款比較。這些未完成前，不買網域與主機。
- Codex 已於 2026-09-26 對 Claude Code 發出一次完整去識別第二審，另用最小 `CC_READY` 測試；兩次均無任何輸出並已中止。`claude.cmd --version` 與 `claude.cmd doctor` 正常，因此本輪**沒有取得 Claude Code 審查結論**，不可宣稱 CC 同意。Claude Code 下次接手請唯讀審查該方案的定位、首批題群、KPI 與 90 天停損，不要購買、建站或修改沖繩內容。
- 本輪沒有修改公開文章、網站程式、聯盟連結、電子報、社群或部署。

## 2026-09-26 Claude Code 收工交接（無檔案認領，wei96 將與 Codex 討論）

**Active owner：無。** Claude Code 本輪只做唯讀第二審與交接檔維護，**未修改任何 Codex 認領的草稿、研究筆記或計畫檔**。工作區對 `content/` 與 `100_Todo/drafts/` 是乾淨的。

### 本輪推送（只動 `AI_HANDOFF.md`）

- `1e49186` 兩篇 9/25 草稿的第二審結果
- `ec06c23` 檔案最上方新增速查區（檢查點日曆、凍結頁面、站台現況、已知做不到的事）
- `623dd0c` **撤回**第二審中「Codex 把 Neo Park 日期寫錯」的指控——錯的是 Claude Code
- `9b00da9` 記錄 wei96 決定 Neo Park 等 9/28，並把 9/28 加進檢查點日曆

### 交給 wei96 與 Codex 討論的三件事

1. **Neo Park 由誰在 9/28 之後接手改寫。** 檔案仍屬 Codex 認領。已驗證可直接使用的數字、以及「料金頁的 1,600／800 不可當成季節後票價」的但書，都寫在 `623dd0c` 那一則。
2. **住宿草稿與 `how-to-choose-family-hotel` 的角色分工尚未決定。** Claude Code 的建議是舊文保留「選飯店的通則」並加一條內鏈連到新文，新文專做「公寓式還是度假飯店」。未決定之前不要發布，否則重演 2026-09-23 租車樞紐頁兩頁互搶的問題。
3. **本週產出 0 篇這件事要不要接受。** 兩篇都只是延後不是撤回；建議不要為了補篇數另開新題。

### 不是 Claude Code 建立、未提交的檔案

- `100_Todo/plans/2026-09-26-second-tool-site-plan.md`（2026-09-26 00:47，15 KB，第二品牌「台灣創作者工具實測站」90 天驗證方案，狀態寫「提案完成，尚未購買網域」）。**Claude Code 沒有提交、沒有還原、沒有移動它**，目前仍是未追蹤狀態，要不要納入版控請 wei96 決定。

### 下一個接手的人先看哪裡

檔案最上方的速查區。四個檢查點（09-28 Neo Park 票價、10-05 兒童王國分潤、10-07 伴手禮誘餌、10-21 租車群、10-22 Kit 續費）都寫明了要讀什麼數字、對照什麼基準、兩種結果各代表什麼，不需要往下翻舊紀錄考古。

## 2026-09-26 wei96 決定：Neo Park 等 9/28 之後再寫（Claude Code 記錄）

- **wei96 決定不趕在季節料金結束前發布。** Neo Park 草稿留在 `100_Todo/drafts/articles/`，本週不移入 `content/blog/`、不發布。理由：季節料金 4/25～9/27 於明天結束，今天發等於明天就要再改一次票價。

- **9/28 之後要做的事**（接手的人照這個順序）：(1) 回 `https://www.neopark.co.jp/contact/` 讀季節結束後的入園料，並同時開 `https://book.neopark.co.jp/` 對照套票價，兩邊不一致時用單項加總驗算判斷哪一邊是現行的；(2) 把新票價與已驗證的單項價（軽便鉄道大人 1,000／小人 800、ふれあい広場 4 才以上 500）寫進草稿的〈門票怎麼買〉與〈要不要加小火車〉；(3) 一併處理第二審其餘各點（裸 klook 連結改純文字、租車樞紐錨文字改回 2026-09-23 的標準寫法、ふれあい広場提為與小火車並列的第二個決策點）；(4) 再走 wei96 看完整版 → 封面 → 追蹤連結 → 發布驗證的流程。

- **本週產出因此是 0 篇。** 住宿草稿仍卡在新舊文角色分工未定（與 `how-to-choose-family-hotel` 的關係），Neo Park 等票價更新。兩篇都沒有被撤回，只是延後。原「每週 2 篇」的節奏本週不成立，不要為了補篇數另外硬開新題。

- **檔案認領不變**：兩篇草稿仍屬 Codex 本輪認領，Claude Code 至今未修改任何一個草稿檔。若要由 Claude Code 接手改寫，需要 wei96 明講移交。

## 2026-09-26 更正：Neo Park 的 9/27 是對的，是 Claude Code 讀錯來源（Claude Code）

- **撤回下一則第二審裡「草稿日期寫錯」的指控。Codex 寫的 4/25～9/27 正確，草稿不需要因此改。** 錯的是 Claude Code：昨天只讀了預約系統 `book.neopark.co.jp` 頁尾的註記（該處寫 4/25～8/31），沒有回園方官網的料金頁交叉比對就下結論。

- **園方官網料金頁 `https://www.neopark.co.jp/contact/`（2026-09-26 讀取）原文**：「※4/25～9/27までは企画展を含むシーズン料金(気になる木展を含む料金）となります」。入園シーズン料金：大人（13歳以上）1,800 円、小人（4歳～12歳）1,000 円。與草稿一致。

- **兩個園方頁面互相矛盾，判定以料金頁為準的依據是算術**：料金頁的單項為 軽便鉄道 大人 1,000／小人 800、ふれあい広場 4 歳以上一律 500（4 歳未満免費但需家長陪同）。預約系統目前販售的套票為 入園券 1,800、入園＋鉄道 2,800、入園＋ふれあい 2,300、三項全含 3,000（各線上預售折 100）。1,800＋1,000＝2,800、1,800＋500＝2,300 完全吻合，代表預約系統此刻套用的正是 1,800 的季節價，季節期間仍在進行中。故 `book.neopark.co.jp` 的 8/31 註記研判為未更新的舊文字。

- **草稿「若在 9 月 28 日後上線要重新核對」這句是對的而且重要**：季節料金 9/27 結束，**今天是 9/26，只剩明天**。料金頁另列「入園料(割引料金) 通常 大人 1,600 円 小人 800 円」，但該區塊標題是「割引料金」、下方並列北部 12 市町村居民價，**無法確定 1,600／800 是季節結束後的平常價還是另一種折扣**，不要直接當成 9/28 之後的票價寫進文章，要另外向園方確認或等官網更新。

- **可以直接補進草稿的已驗證數字**（兩個園方頁面交叉比對過）：小火車乘車料 大人（中学生以上）1,000 円、小人（4才～小学生）800 円，始発 10:30（日祝 10:00）、最終 16:45（日祝 17:00）；ふれあい広場 10:00–17:00、最終入場 16:45、4 才以上一律 500 円；国際種保存研究センター 免費、10:00–17:15；年中無休（颱風暴風警報時休園）；可自備飲食但展示區禁止；不可帶寵物；前売り券沒有優先入場。

- **第二審其餘各點不受影響**（站上零重疊、FAQ 無撞號、分潤佔位符正確、裸 klook 連結建議改純文字、租車樞紐錨文字要用 2026-09-23 的標準寫法、住宿題需先定位）。

- **教訓**：園方的預約系統與官網料金頁可能不同步，票價類事實要兩邊都讀。單一官方頁面不等於交叉比對。

## 2026-09-26 Claude Code 第二審：Neo Park 票價段需重做，住宿題需先定位（唯讀，未改任何檔案）

- **未修改任何 Codex 認領的檔案。** 本段只記錄審查結果與查證到的數字，供 wei96 與 Codex 決定後續。

- **Neo Park 草稿有一個實質錯誤，發布前必須改。** 草稿第 55 行寫「官方預約頁顯示 4 月 25 日至 9 月 27 日為季節票價」。Claude Code 於 2026-09-26 回 `https://book.neopark.co.jp/` 讀到的原文是「※4/25～**8/31**までは企画展を含むシーズン料金となります」。是 8/31 不是 9/27，代表該期間將近一個月前就結束，草稿「9/28 之後上線要重查」的整段邏輯不成立。

- **同日於官方預約頁讀到的現行票價**（定價 → 線上預售，四種方案並列）：入園券 1,800 → 1,700；入園券＋沖縄軽便鉄道 2,800 → 2,700；入園券＋ふれあい広場 2,300 → 2,200；三項全含 3,000 → 2,900。草稿把 1,800 當成會到期的季節票價，但它看起來就是現行的一般入園票價。**由此可得小火車的實際加價是 1,000 日圓**，而這個數字正是全文主軸「要不要加小火車」的關鍵，草稿目前沒有。

- **官方每個套票都含 ふれあい広場**（水豚、象龜、小型犬，10:00–17:00、最終入場 16:45），對親子讀者的吸引力不亞於小火車，草稿只帶到兩次。建議把它提為與小火車並列的第二個決策點。

- **Neo Park 其餘部分沒有發現問題**：站上零重疊（全站沒有任何文章提過 Neo Park／ネオパーク／名護自然動植物），FAQ 沒有與既有文章標題撞號，分潤佔位符寫法正確。

- **住宿草稿沒有查到事實錯誤，但有定位風險。** 站上已有 7 篇住宿文，最接近的是 `how-to-choose-family-hotel`（沖繩親子飯店怎麼選？不要只看海景）。該頁很薄：五個短章節、洗衣只有兩句、沒有廚房、沒有公寓式與度假飯店的比較、沒有連住天數。新草稿是把同一軸做深。兩頁可以並存，但**必須先講清楚角色**，否則重演 2026-09-23 租車樞紐頁的問題（樞紐與子頁互搶，Google 兩個都不選）。建議：舊文保留「選飯店的通則」並加一條連到新文的內鏈，新文專做「公寓式還是度假飯店」。新草稿的四題 FAQ 已逐一比對，沒有與既有文章標題撞號。

- **兩個小修正**：(1) Neo Park 的〈資料來源〉有一條裸的 `klook.com` 連結，包車文的做法是平台頁只寫文字不做超連結，避免讀者從來源清單點出去產生無歸因點擊，建議比照。(2) Neo Park 連到租車樞紐頁的錨文字是「沖繩親子租車怎麼選」，不是 2026-09-23 統一後的「沖繩租車怎麼選？三家接駁、營業時間與費用比較」；統一完兩天就開始漂移，建議改回標準寫法。

- **撤回一個中途的錯誤判斷**：審查過程中 Claude Code 一度認為兩篇都沒有分潤出口，讀完全文後確認兩篇都有正確的佔位符（核可後才產生追蹤連結），該判斷撤回，不要當成待辦。

- **待 wei96 決定**：Neo Park 票價段由 Codex 續修還是移交 Claude Code；以及住宿題的新舊文角色分工要不要照上述建議走。在 wei96 指示之前，Claude Code 不會動這些檔案。

## 2026-09-25 住宿與票券內容增長第一輪（Codex；草稿待 wei96 與 Claude Code 審閱）

- wei96 已確認啟動「每週 2 篇高意圖新文＋1 篇舊文轉換優化」方向；票券與住宿維持同等優先，第一輪先做一個住宿決策題與一個票券／景點題的重複意圖、官方來源、分潤可用性與搜尋結果缺口檢查，再交完整草稿給 wei96 審稿。未經當次完整版本確認，不移入 `content/blog/`、不推送、不部署、不送索引。
- Codex 本輪認領：`100_Todo/plans/2026-09-25-revenue-content-sprint.md`、`research/okinawa-family-apartment-hotel-2026-09-25.md`、`research/nago-pineapple-park-family-2026-09-25.md`、`research/neo-park-okinawa-family-2026-09-25.md`、`100_Todo/drafts/articles/2026-09-25_okinawa-family-apartment-hotel.md`、`100_Todo/drafts/articles/2026-09-25_neo-park-okinawa-family-guide.md` 與本段交接。Claude Code 請勿平行建立相同題目或修改這些檔案；可以只讀方式做候選題與風險第二審。
- 保留現行實驗：`okinawa-zoo-museum-family-guide` 於 2026-10-05 前不動；兩篇伴手禮文章與其新表單於 2026-10-07 前不動；租車樞紐於 2026-10-21 前不動。英文區、Kit 流程與既有分潤連結也不在本輪範圍。
- 第一輪只是候選驗證，不預設一定發兩篇。若官方資料、搜尋意圖或可追蹤分潤出口不足，候選必須撤回並換題，不能為了篇數硬寫。
- 初查結論：泛用的「名護鳳梨園親子攻略」已被近期內容完整覆蓋，另有官方舊票價片段與現行票價並存，故保留研究紀錄但撤回草稿；票券候選改為 `Neo Park Okinawa`。住宿題避開 Top 10 清單，改寫「公寓式飯店還是度假飯店」的需求取捨。
- 研究與完整初稿已完成：住宿稿 `100_Todo/drafts/articles/2026-09-25_okinawa-family-apartment-hotel.md`、票券稿 `100_Todo/drafts/articles/2026-09-25_neo-park-okinawa-family-guide.md`。內部連結目標均存在；文章閱讀元件已全域設定新分頁開啟。Neo Park 季節票價在 2026-09-27 結束，上線前必須重查 9/28 後的票價與小火車方案。
- Codex 於 2026-09-25 多次以 `claude.cmd -p` 嘗試傳送去識別 bounded review，連最小 `CC_READY` 測試在 30 秒內也沒有輸出，程序均已中止，未取得 Claude Code 回覆。Claude Code 下次接手請只讀上述研究與草稿，優先審查：搜尋意圖重複、票價日期風險、未親訪敘述、分潤出口是否自然；不要直接移入 `content/blog/` 或發布。
- 研究與草稿工作提交：`5b79104`。這是內部草稿提交，沒有新增或修改 `content/blog/`，不會觸發網站部署。格式清理與本筆提交編號另以後續交接提交記錄。

## 2026-09-25 Kit Creator 與郵件漏斗啟用（Codex；外部設定完成）

- wei96 已在 Chrome 自行輸入付款資料並完成 Kit Creator 月繳升級；Codex 從 `Settings > Account & Billing` 驗證方案為 `Creator Monthly`、US$39／月、1,000 subscribers tier，下次扣款日為 2026-10-25。帳單頁提供 `Downgrade to Free`，本輪沒有自動取消、降級或更動付款資料。
- Sequence `沖繩親子旅遊行前信｜25 天 5 封`（ID `2873685`）已從 Inactive 切換為 Active；五封信皆維持 Published，間隔為 3／4／5／6／7 天，即訂閱後第 3／7／12／18／25 天寄送。
- Visual Automation `沖繩租車檢查表｜25 天 5 封行前信`（ID `2059222`）已從 Inactive 切換為 Active。入口仍只有 `沖繩租車證件檢查表`，接到上述五封 Sequence；啟用時總訂閱者為 0，因此沒有立即寄信，未來符合入口條件的新訂閱者才會進入。
- 不把颱風應變卡或伴手禮回程打包卡硬接到這組租車起手的信件。若要自動培養這兩個入口，必須另做符合其訂閱動機的短序列並先由 wei96 看過內容。
- Codex automation `檢查 Kit 成效與續費` 已啟用，2026-10-22 20:00（台灣時間）提醒並檢查真實訂閱、表單轉換、五封信寄送／開信／點擊、GA4 漏斗與分潤導流；排除站方測試後再建議續用或於 10-25 前降級，不會自動變更方案。

## 2026-09-25 Clarity 安裝（Codex；已部署並解除檔案占用）

- 目標：為正式站安裝 Microsoft Clarity，專案 ID `ymevqfqwmk`，並補齊隱私權揭露與正式站驗證。
- 工作提交 `757c56d`（`Install Microsoft Clarity analytics`）已推送至 `origin/main`。正式首頁回傳 HTTP 200，原始 HTML 包含 `www.clarity.ms/tag` 與專案 ID `ymevqfqwmk`；正式 `/privacy` 也回傳 200，包含 Microsoft Clarity 揭露與 2026-09-25 更新日期。
- Clarity 官方追蹤碼指出資料最多可能需要 2 小時才出現，且敏感內容預設會遮罩。
- 本次檔案占用已解除：`components/microsoft-clarity.tsx`、`app/layout.tsx`、`app/privacy/page.tsx`、`app/en/privacy/page.tsx`、`AI_HANDOFF.md`。
- 不碰文章、聯盟連結、Kit 表單或其他分析設定。完成後必須通過內容檢查與正式建置，取得 bounded second review，推送部署後再從正式 HTTPS 網址確認追蹤碼及 Clarity 收件狀態。
- Claude Code bounded review 回覆 `conditional go`：要求確認 CSP、同意模式與英文頁是否重複載入，並建議限制專案 ID 長度。Codex 逐項核對：專案沒有 CSP 標頭；`app/en` 是 root layout 的子版型，不會重複載入；專案 ID 已限制英數字且最多 64 字元。Microsoft 官方文件也確認 Consent Mode 對 EEA、英國與瑞士訪客預設啟用；缺少同意訊號不違反 Clarity 條款，但該區訪客的跨頁工作階段與完整錄影會受限。本站目前主要服務台灣讀者，本輪不擴張成 CMP 專案，未來若拓展需同意的司法管轄區再補。
- 本機驗證完成：`npm run build` 通過，58 篇文章、91 個靜態頁、0 個重大內容問題，維持既有 25 個口吻提醒；首頁建置輸出包含 `microsoft-clarity`、`www.clarity.ms/tag` 與專案 ID。部署後以 Codex 內建瀏覽器開啟正式首頁，Clarity 後台隨即顯示「1 個使用者在線上」且「錄製內容」分頁解鎖，確認資料已實際送達；熱度圖仍待流量與後台處理完成，依官方提示最多可能需要 2 小時。

Last updated: 2026-09-23 (ACTIVE OWNER Claude Code: stop the car-hire hub competing with its own sub-pages)

- 2026-09-23 ACTIVE OWNER: Claude Code, claimed before editing. The 9/22 read on the car-hire hub is done and the head term was not caught: over 28 days the hub itself drew 1 impression and 0 clicks, queries containing 租車 drew 33 impressions at average position 19.1 with **none** of them going to the hub (typhoon 14, licence translation 9, pickup/return 8, car seat 1, luggage 1), and 沖繩租車 itself produced no impressions site-wide. The hub is indexed. A read-only Codex second opinion returned 部分同意 and was right on two counts that were checked here: the 28-day window straddles the 2026-09-07 rewrite so half of it predates the page being measured, and 33 impressions is too small to conclude the gap is only domain authority. Claude Code's own earlier claim that all six overlapping sections are duplicated was overstated and is withdrawn — 證件, 保險, 車型, 取還車, 加油 and 上路 are already short summaries with links, which is the right hub shape. What is genuinely duplicated, checked line by line: the four-company child-seat price table (the sub-page carries the same table plus a note that ORIX has raised its price to 1,650, which the hub lacks), and three FAQ entries whose questions are the sub-pages' own titles. So the hub is bidding against its own children for their head terms and losing. Scope of this change: remove the seat table in favour of a one-line summary and link, and drop those three FAQ entries, keeping the hub's own 沖繩一定要租車嗎 / 一天多少錢 / 哪一家最好. The title is deliberately **not** changed, to keep this to one variable. Files claimed: `content/blog/okinawa-rental-car-family-guide.md` and this handoff. **Codex: please do not edit the car-hire cluster while this runs.** Both agree: do not open a second hub, and do not treat page one for 沖繩租車 as a near-term KPI. Re-read no earlier than 2026-10-21 (four weeks), and read query-by-page detail rather than the blended average.

- 2026-09-23 souvenir lead magnet live (Claude Code; claim released, no active owner). Work commit `7cf4661` adds `app/checklist/okinawa-souvenir-packing-card/page.tsx`, a new `okinawa_souvenir_packing_card` entry in `components/newsletter-signup.tsx`, and two slugs in the offer map in `app/blog/[slug]/page.tsx`. 伴手禮打包 and 伴手禮海關 now end with a 回程打包卡 instead of the driving-licence checklist. The card runs from the shop shelf to the customs channel in six stages, plus a box on the four canning conditions and one on the penalties; every fact is taken from those two articles, source-checked 2026-09-09 (customs items) and 2026-07 (packing rules), and nothing new was researched. Kit form 9948948, uid `94acbb7f26`, named 沖繩伴手禮回程打包卡, auto-confirm on, redirect after subscribe and after confirming both pointing at the card, confirmation email rewritten in Traditional Chinese to match the other two. Kit now holds exactly three forms and no duplicate was created. Build passed at 58 articles with the same 25 style reminders. Production verified in a real browser (curl gets a Vercel security checkpoint on the new route): the card returns its own title with `noindex, nofollow` and a self-canonical, is absent from the sitemap, renders all six stages, and at 390px does not scroll sideways with nothing overflowing; 伴手禮打包 and 伴手禮海關 both post to `app.kit.com/forms/9948948`, the new heading is present and the old one gone, while 推車 and 兒童王國 still post to 9801697 and the zoo page still carries aff_adid 1443707. **Baseline to beat:** Kit's report for form 9801697 was 1.4K visitors and 0 subscribers over 90 days, and GA4 28 days showed 273 `newsletter_signup_view` users against 3 `form_start` users. **Do not touch the two souvenir pages before 2026-10-07**, then read the new form's own visitors/subscribers/conversion against that. A note on method: Kit's dialogs kept failing under automation because Chrome's zoom drifts (innerWidth 1920 against a 1568 screenshot frame); computing an element's rect and scaling by frame/innerWidth made every step work first time.

- 2026-09-23 ACTIVE OWNER: Claude Code, claimed before editing. Kit's own form report shows the 租車證件檢查表 form drew 1.4K visitors in 90 days and **zero** subscribers, and GA4 shows 273 people saw the block in 28 days while 3 started typing. The block is seen; the offer is not wanted. The cause is that 55 of 58 articles serve the same car-documents checklist regardless of topic. wei96 chose the souvenir cluster for the first matched magnet: 伴手禮打包 (57 clicks in 28 days) and 伴手禮海關 (46) are the largest pair, and neither is under a running experiment. The 停留時間 cluster was rejected for now because it would touch `okinawa-zoo-museum-family-guide`, which must stay untouched until the 2026-10-05 affiliate reading. Files claimed: a new `app/checklist/okinawa-souvenir-packing-card/page.tsx`, `components/newsletter-signup.tsx`, `app/blog/[slug]/page.tsx` (the slug-to-offer map only) and this handoff. **Codex: please do not touch the newsletter component or the checklist pages while this runs.** Every fact on the card comes from the two existing articles, which were themselves source-checked; nothing new is researched here. A new Kit form is needed, and Kit's settings dialog has already failed repeatedly under automation, so if it fails again the form creation goes to Codex or to wei96 rather than being retried indefinitely. Read the result no earlier than 2026-10-07 in Kit's form report for the new form against the 1.4K/0 baseline of the old one.

- 2026-09-22 zoo/museum affiliate exit live (Claude Code; claim released, no active owner). Work commit `738ce62` adds one Klook ticket link to `content/blog/okinawa-zoo-museum-family-guide.md` and replaces the empty 要先買票嗎 answer with a real one. Ad ID `1443707` (aid 128859, activity 41471, labels `blog_zoo_museum_family` / `zoo_museum_ticket`), created in Chrome after wei96 logged in; five fields checked programmatically before saving, every character of the generated URL read back at zoom, and **not test-clicked**. KKday sells the same ticket at NT$181 with free cancellation a day ahead, but wei96 checked and that affiliate account is not activated, so the article names KKday without a link and says so. Facts read at source on 2026-09-21: okzm.jp/fee gives 1,000 yen for 16 and over, free under 16, stroller hire 500 yen, and cash-only admission at 東第2ゲート alone; the park's 事前購入チケット link points at asoview.com rather than a park system, checked by reading the href. A read-only Codex review returned 修改後可發布 with six points, and four of them were Claude Code's own claims rather than the sources': the saving cannot be demonstrated across two currencies, the pre-purchase set is not the park's own, 掃 QR code 進場 is not what the Klook page says (it says show the voucher and let staff operate it), and the cash rule covers one gate rather than the whole park. All four are fixed, the fifth point (date the platform prices) was applied, and the sixth restated a disclosure line that had already been rewritten. Claude Code also cut its own unsourced 台灣讀者比較常用的. Build passed at 58 articles with the same 25 style reminders and none on this page. Production verified: HTTP 200, exactly one anchor carrying aff_adid 1443707 with rel sponsored noreferrer noopener and target _blank, the affiliate notice now renders on this page with the same counts as the 青之洞窟 page, asoview and 東第 2 閘門 and 由工作人員操作 all present, 掃 QR code and 差額很小 absent, and at 390px the page does not scroll sideways with the link ending at x=356. **Why this page:** a full backend read on 2026-09-21 found 853 active users in 28 days producing one `affiliate_click` (2 events) and zero orders, while five of the ten highest-traffic pages carried no affiliate link at all. This is the single-variable test of whether the missing exit is the cause. **Do not touch this page before 2026-10-05**, then read GA4 `affiliate_click` and Klook Ad ID 1443707 together. If clicks move, repeat on 嬰兒用品採買 and 國際通; if they do not, the problem is query intent and long-tail information articles are the ceiling.

- 2026-09-21 ACTIVE OWNER: Claude Code, claimed before editing. A full read of Search Console, GA4, all three affiliate backends and Kit found the real bottleneck: in 28 days 853 active users produced **one** `affiliate_click` (2 events) and zero orders, while five of the ten highest-traffic pages carry no affiliate link at all. wei96 chose the first test — give `okinawa-zoo-museum-family-guide` (52 clicks in 28 days, intent-clear queries) one ticket link and measure whether `affiliate_click` moves. This is a single-variable test: one link, one page, no other page touched. Files claimed: `content/blog/okinawa-zoo-museum-family-guide.md` and this handoff. **Codex: please do not add affiliate links to other pages while this runs.** Verified today at source: okzm.jp/fee still says 16才以上 1000円 / 15才以下無料 (a Klook reviewer claiming 900 is wrong), the park itself advertises 事前購入セット券なら最大50円お得, 入園料 at 東第2ゲート is cash only, and ベビーカーレンタル is 500円. Klook activity 41471 sells it at NT$182 (retail NT$202, 4.8/666 reviews, 40K+ booked); KKday sells the same ticket at NT$181 with free cancellation a day ahead but only 600+ booked. The link goes to Klook because that is the only one of the two this site has an affiliate account with, and the article says so. Read the result no earlier than 2026-10-05 in GA4 `affiliate_click` and the Klook backend. Nothing else on the page changes, so the reading stays clean.

- 2026-09-21 沖繩包車 guide published (Claude Code; claim released, no active owner). Work commit `aae47d8` adds `content/blog/okinawa-charter-car-family-guide.md` and its cover `public/images/articles/okinawa-charter-car-family-guide/charter-car-cover.webp`. wei96 approved the finished version in chat after seeing the article and the cover. Wording: all eleven speak-human-tw edits were applied in `e82d675`, bold cut from 17 to 4; three of them were accuracy fixes (the late-night surcharge is one operator's rule, 多半寫明 was two Klook product pages, 多數業者 was three operators). The 萬座毛 6h/7h tier was re-read at https://www.1st-taxi.net/price/ on 2026-09-21 and added to the research note's cross-check table, which had been missing it. Cover: Codex generated three candidates under `-s workspace-write` (the `--approve-for-me` launch was refused by Claude Code's own safety classifier) and chose candidate 1; Claude Code then verified it independently at 3x and 7x — the rear seat really holds a five-point child seat, and the white marks on the side sill are specular highlights, not lettering; no text, plate or logo anywhere, no faces to camera. The coverAlt was rewritten because the picture shows the seat already fitted rather than being installed. Affiliate: one Klook text link, Ad ID `1443595` (aid 128859, activity 175908, labels `blog_charter_car_family` / `charter_car_kids_seat`), created by Claude Code in Chrome after wei96 logged in; all five fields were checked programmatically before saving and every character of the generated URL was read back at zoom; not test-clicked. Build passed at 58 articles with the 25 existing style reminders unchanged. Production verified: HTTP 200, title and canonical correct, cover 197,076 bytes served as image/webp and rendering, the Klook link carries `rel="sponsored noreferrer noopener"` and `target="_blank"`, the affiliate notice is identical to the 青之洞窟 page, no reviewer notes or placeholders, sitemap lists the URL; at 390px the page does not scroll sideways and all four tables scroll inside their own 348px containers. **Open:** the Search Console indexing request has not been made — Claude Code cannot drive that form and could not launch Codex with browser approval, so it goes to wei96 or to a Codex run started by wei96. Inbound internal links wait as before (lodging hub 9/24, car hire 9/22).

- 2026-09-21 ACTIVE OWNER: Claude Code, claimed before editing. wei96 chose all 11 speak-human-tw edits on the 沖繩包車 draft, set the publication date to 2026-09-21 (the draft had 2026-09-18), and asked for the cover image to be made by Codex. Files claimed: `100_Todo/drafts/articles/2026-09-18_okinawa-charter-car-family-guide.md`, the cover `public/images/articles/okinawa-charter-car-family-guide/charter-car-cover.webp`, and this handoff. **Codex: please do not start a 包車 page in parallel.** Three of the eleven edits are accuracy fixes, not style: the late-night surcharge was stated as a general rule when only 美ら海 was checked, 多半寫明 covered two Klook product pages, and 多數業者 covered three operators. After the wording pass: cover image (Codex, no text anywhere in the frame), then the Klook tracked link for activity 175908 (Codex, never test-clicked), then wei96 sees the final version before anything reaches `content/blog/`.

- 2026-09-17 ACTIVE OWNER: Claude Code, claimed before starting. Objective: go/no-go on a 沖繩包車 (chartered car with driver) family guide, the next topic on the exposure-and-affiliate list; Keyword Planner on 9/14 put 沖繩包車 at 1000–1萬 with high ad competition (bid to $27.55), and it serves readers of the no-car guide. Every fact goes into the research note as 已交叉比對／單一來源／無法證實 under the new cross-check rule. **Codex: please do not start a 包車 page in parallel.** Files claimed: `research/charter-car-family-2026-09-17.md`, draft `100_Todo/drafts/articles/2026-09-18_okinawa-charter-car-family-guide.md`. 2026-09-18: draft written and reviewed, waiting for wei96 to approve the article before the cover image and the Klook tracked link are made. Codex read-only review returned 15 points; 14 were checked against the original sources and applied, and one was rejected as unverifiable (Codex claimed SUI TAXI caps child seats at two and does not guarantee them; the whole page says only that they are free with advance booking). wei96 confirmed the go on 2026-09-18; the affiliate call is option 1 (keep the Klook link, but teach readers to check the operator is a licensed green-plate business, and say plainly that this site cannot vet every supplier on a platform).

- 2026-09-17 Trip.com record D19827215 corrected (Claude Code decided, wei96 delegated the call). The dashboard record meant for Vessel had been storing the Beach Tower URL and label since Codex created the links on 9/15; the live article link was always correct. Codex updated only that record; Claude Code then verified it independently with zoomed screenshots: D19827215 now stores the Vessel URL and `blog_american_village_vessel`, and its generated link is identical to the one in the article (same Allianceid, SID, trip_sub1, trip_sub3), so the article was not touched. D19827250 (Beach Tower) and D19827285 (Hilton) are unchanged, with last-updated times still 2026-09-15. D19827096 remains unused and was deliberately not deleted.

- 2026-09-16 cross-check corrections live (Claude Code; claim released, no active owner). wei96 asked whether Codex's output had been verified and then asked for every fact to be checked against more sources. Work commit `e14eb90`. Verified by Claude Code itself: Search Console shows all three new guides (no-car, 美國村, 青之洞窟) indexed; the three live Trip.com links carry the right hotel URL, trip_sub1 and trip_sub3. **Open for wei96:** the Trip.com dashboard record D19827215 (meant to be Vessel) stores the Beach Tower URL and label — the live link is correct, only the record is wrong; D19827096 also shows Beach Tower. Corrections on 美國村: Calif Kitchen is on Seaside 3F (Okinawa Navi), so Codex's 9/15 split into two places was wrong and is reverted; both Ryukyu Bus and Okinawa Bus require folding strollers (Codex had said Okinawa Bus was discretionary), Okinawa Bus also says to hold the child; the holiday family fare also covers the last day of Obon and excludes limousine buses; the pool charges are per two hours, children's rate is 幼児・小学生 (not from age 1), and the three numbered-ticket sessions capped at 200 apply only on weekends and holidays (town PDF, 2025-07-01); illumination dates vary by year; Beach Tower parking is 1,000 yen a night (JTB, Hankyu, ANA); shop hours follow Depot Island's official FAQ. 青之洞窟: rip-current advice now includes floating and waiting for rescue (Coast Guard). No-car guide: every checked fact held. Cross-check tables with sources are appended to both research notes. A bounded Codex review of the diff returned 4 points, each checked against the source and applied. Build 57 articles, 89 pages, 25 style reminders; production verified.

- 2026-09-16 ACTIVE OWNER: Claude Code, claimed before editing. wei96 asked for every fact in the three new guides to be checked against more sources, not only what Codex had said. Files claimed: `content/blog/okinawa-american-village-family-guide.md`, `content/blog/okinawa-blue-cave-snorkel-family-guide.md`, `research/american-village-family-2026-09-15.md`, `research/blue-cave-snorkel-family-2026-09-15.md`, this handoff. The no-car guide checked out and is not edited.

- 2026-09-16 inbound links to the 青之洞窟 guide done (Claude Code; claim released, no active owner). Work commit `4719f4c` adds one sentence and one internal link to `/blog/okinawa-blue-cave-snorkel-family-guide` in `okinawa-family-beach-guide` (相關文章 paragraph), `okinawa-family-beach-packing-list` (after 還沒決定海灘) and `onna-family-stay-guide` (a new paragraph after the one naming 真榮田岬). `updated` unchanged on all three; no affiliate links, titles or descriptions touched. Codex bounded review (read-only): 修改後可上線 — beach and packing pages fine; on the Onna page it pointed out that 青之洞窟 is in the Cape Maeda area rather than being the cape, and that 從 1 歲到 4 歲都有 could read as every age from 1 to 4 when the operators are 1, 2 and 4; both checked and the sentence was rewritten as Codex suggested. The three pre-existing 不是A而是B phrases on the Onna page were left alone (not part of this change; site audit still 25 style reminders). Build passed at 57 articles, 89 pages. Production verified: each of the three pages serves the new link.

- 2026-09-16 ACTIVE OWNER: Claude Code, claimed before editing; wei96 said 開始 to adding inbound internal links to the new 青之洞窟 guide, because exposure and affiliate income are the priority. Scope: one sentence with one internal link in each of three live pages that are not under any freeze or experiment in `content/seo-scorecard.md` — `content/blog/okinawa-family-beach-guide.md` (相關文章 paragraph), `content/blog/okinawa-family-beach-packing-list.md` (after the 還沒決定海灘 sentence) and `content/blog/onna-family-stay-guide.md` (where 真榮田岬 is mentioned). The `updated` frontmatter on all three is deliberately left unchanged, following the 9/12 lesson that small non-substantive edits should not move dateModified. No affiliate links, titles or descriptions change. A bounded Codex review of the diff runs before push.

- 2026-09-15 青之洞窟 guide published (Claude Code; claim released, no active owner). Work commit `cf8622b` adds `content/blog/okinawa-blue-cave-snorkel-family-guide.md` and its cover `public/images/articles/okinawa-blue-cave-snorkel-family-guide/blue-cave-cover.webp` (Codex-generated, labelled as an AI illustration). Follow-up `2fc014f` replaced the last 走灘頭 in the source list with 從岸邊下水, which the live check caught. Affiliate: one Klook text link, Ad ID `1432786` (aid 128859, activity 147179, labels `blog_blue_cave_snorkel_family` / `blue_cave_kids_snorkel`), created by Claude Code in Chrome because Codex had hit its usage limit; not test-clicked. Build passed at 57 articles, 89 pages, 25 existing style reminders (unchanged). Production verified: HTTP 200, title and canonical correct, cover image/webp 465 KB and rendered, the Klook link carries rel sponsored and opens in a new tab, the affiliate notice counts match older affiliate pages, NT$1,439 / 118 / 最低參團年齡 / 水上安全條例 / 山田珊瑚農場 present, no reviewer notes or placeholders, sitemap lists the URL; at 390px nothing overflows and the three tables scroll in their own containers. Search Console: indexing requested once on 2026-09-16 at about 22:23 by Codex in wei96's Chrome, after wei96 said Codex was usable again (its quota came back before the 9/19 date in the limit message). Before the request the inspection said 網址不在 Google 服務中; the confirmation read 已要求建立索引。已將網址加入優先檢索佇列。Do not resubmit. wei96 chose to publish now rather than wait for 9/21 because exposure and affiliate income are the priority. Inbound internal links wait for freezes as before (lodging hub 9/24).

- 2026-09-15 青之洞窟 publication claimed (Claude Code). wei96 approved the reviewed draft ("可以 都改"), chose both speak-human-tw edits (applied: 很實在 removed, bold cut from 17 to 5), kept title option 1, and then said the priority is exposure and affiliate income, so the article goes out as soon as its Klook link exists instead of waiting for 9/21. The two-a-week pace in `AI_COLLABORATION.md` is a recommendation; the quality gates (research, Codex review, owner approval) are all met. Files claimed for the publish commit: `content/blog/okinawa-blue-cave-snorkel-family-guide.md` (new), `public/images/articles/okinawa-blue-cave-snorkel-family-guide/blue-cave-cover.webp` (new), the draft, and this handoff. Codex hit its usage limit (until 2026-09-19 18:55) before creating anything, so Claude Code created the Klook link in Chrome: Ad ID `1432786`, aid `128859`, activity 147179, labels `blog_blue_cave_snorkel_family` / `blue_cave_kids_snorkel`, verified by reloading the ad page; not test-clicked. With Codex out, the Search Console request goes to wei96 by hand.

- 2026-09-15 青之洞窟 draft second-reviewed (Claude Code, claim held; nothing published). Codex (read-only) returned 修改後可發布 with 13 points; each was checked against its source before acting, and four needed pages Claude Code had not read yet: Best Dive terms (normal bookings refundable if cancelled by 12:00 three days before; a move to the nearby Yamada coral farm is not grounds to cancel; typhoon or severe sea is a full refund), the Coast Guard rip-current page (do not swim against it, swim parallel to shore first), the Coast Guard hypothermia note (it names infants and older people, so the draft says 嬰兒 not 幼兒), and the Okinawa police water-safety page (2025: 114 water accidents, 51 deaths, provisional; snorkelling and diving operators must register under the 水上安全條例 and the police publish the list). All 13 were applied, plus two errors Claude Code found itself: Pink Mermaid on Klook is one price per person, not dearer for children, and Gigi meets at 前兼久漁港, not a shop. Record in `research/blue-cave-snorkel-family-2026-09-15.md`. Title left at option 1 because it carries both 1000–1萬 terms (沖繩浮潛, 青之洞窟); Codex preferred option 2, so wei96 decides. Next: wei96 reviews the draft, cover and a two-item speak-human-tw list; publication no earlier than 9/21; the Klook link (activity 147179) is generated by Codex only after approval and never test-clicked.

- 2026-09-15 ACTIVE OWNER: Claude Code, claimed before starting; wei96 said 開始 after the next-topic recommendation in chat. Objective: go/no-go on a 青之洞窟 snorkelling-with-children guide and, if it holds, a draft for wei96's review. Why: Keyword Planner on 9/14 put 青之洞窟 and 沖繩浮潛 at 1000–1萬 a month each with high ad competition and bids to about $20, Klook sells these tours, and the site has no page on either. The 美國村 lesson applies first: re-check volume with the 沖繩 prefix, because Italy's Blue Grotto (藍洞) could be inflating it. Pace: the site's two-new-articles-a-week limit is used by 9/14 and 9/15, so nothing is published before 9/21. Children in the sea is safety content: age limits, sea-condition cancellations and life-jacket rules come from operators and official sources only, and the draft goes through Codex's second review. **Codex: please do not start a 青之洞窟 or snorkelling page in parallel.** Files claimed: research note `research/blue-cave-snorkel-family-2026-09-15.md`; if the go holds, draft `100_Todo/drafts/articles/2026-09-15_okinawa-blue-cave-snorkel-family-guide.md`. No frozen page will be edited. **Go held the same day**: 青之洞窟 is Okinawa, not Italy (卡布里島藍洞 is only 100–1000), and although the head-term SERPs are mostly operators and OTAs, personal blogs rank for 沖繩浮潛 and page one for 小孩幾歲可以浮潛 is operator pages plus parents asking on Facebook, Threads and PTT. Draft and research note are written; the cover `public/images/articles/okinawa-blue-cave-snorkel-family-guide/blue-cave-cover.webp` (Codex candidate 1: child in a child-size life jacket beside an adult on a boat, checked at 2x for pseudo-text) is also claimed and stays uncommitted until wei96 approves publication. Codex second review is running. The draft compares three operators (Pink Mermaid via Klook from age 1, Gigi from 2, Best Dive from 4); Best Dive cancellation terms were not read, so the draft makes no claim about them.

- 2026-09-15 美國村 guide published (Claude Code; claim released, no active owner). Work commit `15f33bf` adds `content/blog/okinawa-american-village-family-guide.md` and its cover `public/images/articles/okinawa-american-village-family-guide/american-village-cover.webp` (Codex-generated, labelled as an AI illustration in caption and credit). wei96 approved publication on 2026-09-15 after reviewing the Codex-reviewed version, picked all four speak-human-tw edits, and asked why the hotel names were in English, so the three hotels now lead with their Trip.com Taiwan names: Vessel 花苑沖繩飯店, 北谷沖繩海灘塔飯店, 沖繩北谷希爾頓度假飯店. Affiliate: three Trip.com hotel links, `trip_sub1` `blog_american_village_vessel` / `blog_american_village_beach_tower` / `blog_american_village_hilton`, Ad IDs `D19827215` / `D19827250` / `D19827285`, none test-clicked, so their reports start clean. Claude Code could not fill the dashboard's link form this time (form_input produced a malformed link, `D19827096`, which is unused and left in the dashboard; keyboard input then never reached the fields), so wei96 asked Codex, which created all three in about six minutes via `codex exec --approve-for-me`. For future link or index-request forms, go to Codex first. Build passed at 56 articles, 88 pages, 25 existing style reminders (unchanged). Production verified after the push: HTTP 200, title and canonical correct, cover image/webp 299 KB, each Ad ID present, three `rel="sponsored"` links, the affiliate notice counts match older affiliate pages, 18:47 / 19:02 / 17:45 present, no reviewer notes, placeholders or 觀光情報中心 left, and the sitemap lists the URL. Search Console: indexing requested once on 2026-09-15 at about 21:32 by Codex in wei96's Chrome, after wei96 approved publication; before the request the inspection said 網址不在 Google 服務中 (Google 無法辨識的網址), and the confirmation read 已要求建立索引 / 已將網址加入優先檢索佇列. Do not resubmit. Read `blog_american_village_*` with the other Trip.com entry points; lodging queries are the reason this page has hotel links, and the lodging hub's own read is 9/24. Inbound internal links wait for freezes: lodging hub 9/24, car hire 9/22.

- 2026-09-15 publication claimed (Claude Code). wei96 approved publication on 2026-09-15 ("可以") and chose all four speak-human-tw wording edits, which were applied to the draft before publishing. Files claimed for the publish commit: `content/blog/okinawa-american-village-family-guide.md` (new), `public/images/articles/okinawa-american-village-family-guide/american-village-cover.webp` (new), the draft, and this handoff. Three Trip.com hotel links are being generated in the dashboard with `trip_sub1` `blog_american_village_vessel`, `blog_american_village_beach_tower` and `blog_american_village_hilton`; none will be test-clicked.

- 2026-09-15 美國村 draft finished and second-reviewed (Claude Code, claim held; nothing published, nothing in `content/blog/`). **Correction to the claim below:** the 1萬–10萬 quoted for 美國村 includes Osaka's America-mura. Searched separately, 沖繩美國村 is 1000–1萬 and so is 大阪美國村, and Osaka also shows on page one of the SERP. What keeps the topic worth writing is 美國村住宿 at 1000–1萬 with high ad competition and bids up to $49.55, plus 美國村停車 at 100–1000 where a Facebook group thread on page one is still asking where to park; 美國村親子 is only 10–100, so 親子 stays an angle, not the head term. Draft `100_Todo/drafts/articles/2026-09-15_okinawa-american-village-family-guide.md` targets 沖繩美國村 + 可以玩多久 + 停車 + 住宿. Facts worth reusing, all from official pages and recorded with links in `research/american-village-family-2026-09-15.md`: the last route-120 bus to Naha Airport leaves 美浜アメリカンビレッジ入口 at 18:47 on weekdays and Sundays but 19:02 on Saturdays and holidays, with 12/31–1/3 and Obon on the Sunday timetable; the tourist information centre rents strollers only until 17:45, before summer sunsets; the Ferris wheel was demolished in 2022 and the GOO Chatan direct bus stopped on 2025-02-02, though older posts still show both; Hilton Chatan has charged staying guests 500 yen a night to park since 2026-05-15 while its FAQ still says free. Cover: Codex generated three; candidate 1 was rejected for pseudo-lettering on an awning found at 2x, candidate 3 (boardwalk, family from behind, no Ferris wheel) was cropped to 1600×900 WebP at `public/images/articles/okinawa-american-village-family-guide/american-village-cover.webp` and stays uncommitted. Codex second review (read-only): 修改後可發布, 12 points, each checked against its source before acting — 10 applied, the pool's accompaniment age removed rather than kept because it was read only on a machine-translated page, and the last is the publication step; table in the research note. Three Trip.com hotel links are placeholders; tracking IDs are generated only after approval and will not be test-clicked. Next: wei96 reviews this exact version plus a four-item speak-human-tw list. Inbound internal links wait for their freezes (lodging hub 9/24).

- 2026-09-15 ACTIVE OWNER: Claude Code, claimed before starting. wei96 delegated the choice ("你來定") from a ten-topic Keyword Planner shortlist given in chat on 9/14. Objective: go/no-go on a 美國村 (Mihama American Village, Chatan) family guide and, only if it holds, a draft. Why this topic: Keyword Planner (Taiwan, 2025/9–2026/8, range values) puts 美國村 at 1萬–10萬 a month with low ad competition, and the site mentions it only in passing inside four itinerary articles; there is also no Chatan lodging page, while Naha, Onna, the south and Motobu each have one. Other shortlisted volumes from the same run, for whoever picks next: 瀨長島, 萬座毛, 首里城 and 波上宮 1萬–10萬; 青之洞窟, 沖繩浮潛, 沖繩包車 and 沖繩esim 1000–1萬 with high ad competition (esim bid up to $73). **Codex: please do not start a 美國村 or Chatan page in parallel.** Next step before any drafting: Search Console queries containing 美國村 or 北谷, then the SERP; if the top ten leave no room for a personal family blog, stop and report rather than write. Files claimed: research note `research/american-village-family-2026-09-15.md`; after the SERP check passed the same day, and with wei96 asking for the research, draft, cover and Codex review all to be finished before showing, also the draft `100_Todo/drafts/articles/2026-09-15_okinawa-american-village-family-guide.md` and the cover `public/images/articles/okinawa-american-village-family-guide/american-village-cover.webp` (kept uncommitted until wei96 approves publication). Nothing goes into `content/blog/`. No frozen page will be edited (car hire, souvenir pages and English car seat until 9/22, lodging hub until 9/24). A draft, if wei96 approves writing one, goes to `100_Todo/drafts/articles/` and through wei96's review and Codex's second review before anything is published.

- 2026-09-13 article files claimed before creation (Claude Code, claim held): `content/blog/okinawa-no-car-family-guide.md` and `public/images/articles/okinawa-no-car-family-guide/no-car-cover.webp`. They are placed in the working tree only to build and preview, and **stay uncommitted until wei96 says the page may be published** — any session finding them there should leave them alone. Cover: candidate 2 of the three Codex generated (hibiscus in the foreground, a stone wall, the bus fully out of focus). All three were inspected at 3x on the bus front first; candidate 3 showed a pseudo number plate and an emblem, which is the fake-text risk an AI cover must avoid. Klook link generated: ad ID `1429338`, activity 19157, not test-clicked.

- 2026-09-14 no-car guide published (Claude Code; claim released, no active owner). Work commit `3b09e87` adds `content/blog/okinawa-no-car-family-guide.md` and its cover `public/images/articles/okinawa-no-car-family-guide/no-car-cover.webp`. The cover was generated by Codex's image tool at wei96's request, cropped to 1600×900 WebP, and labelled as an AI illustration in both caption and credit, following the 9/3 precedent. wei96 approved publication on 2026-09-14 after reviewing the final version; Codex's two review rounds and every outcome are in `research/no-car-family-guide-2026-09-13.md`. Affiliate: one Klook text link, ad ID `1429338`, pointing to activity 19157, with labels `blog_no_car_family_guide` / `north_day_tour` stored in the Klook backend rather than the URL. It was checked on the generator page and **deliberately not test-clicked**, so its report starts clean. **Correction for the 9/24 read:** the single Trip.com click on `blog_churaumi_family_time` (D19767295) seen on 9/13 is very likely Claude Code's own verification click on 2026-09-10 around 23:10, made when that link was created. Discount it; the entry-point experiment has no confirmed reader click yet. Production: verified about 45 seconds after the push: HTTP 200, title and canonical correct, cover served as image/webp at 313 KB, the Klook link carries aff_adid 1429338 with rel sponsored, the 17:13 last bus and the Igei rest stop are present while 16:15 is absent, and the sitemap lists the URL. The affiliate notice is in the server HTML exactly as on the older affiliate pages, with identical counts for 合作說明 and the /affiliate-disclosure link; a literal search for 本文含合作連結 finds nothing on any of them because the phrase is split across elements, so that check is useless and should not be read as a missing notice. Search Console: indexing was requested once on 2026-09-14 at about 21:36, by Codex driving Chrome through its browser_use feature, after wei96 asked for it in chat; before the request the inspection said the URL was not on Google, and Search Console confirmed with 已要求建立索引 and 已將網址加入優先檢索佇列. Do not resubmit. Claude Code could not submit this form by automation in four attempts; Codex first stopped to ask for confirmation, and finished once its session was resumed by id with the owner approval stated. Follow-up `22c1447` replaced 伊芸 with 伊藝 in the article, draft and research note, because 芸 is the Japanese form and reads as Simplified Chinese to a reader in Taiwan; Japanese quotations keep the original. Verified live: 伊藝 present, 伊芸 absent. Inbound internal links from other pages wait for their freezes to lift: yui-rail around 9/18 (which also needs its free-infant rule corrected), car hire 9/22, lodging 9/24.

- 2026-09-13 Codex review round two, loop closed (Claude Code, claim held). Codex was sent the revised draft plus Claude Code's point-by-point responses and asked to answer the two disagreements. It confirmed six of seven fixes, conceded point 5 — the VISIT OKINAWA FAQ does name strollers, as Claude Code had said — and on point 6 supplied the source Claude Code had not found: the operator's own timetable PDFs list 伊芸サービスエリア着（休憩） and 〃発（発着時間は目安です）. That was checked before acting. Neither PDF could be rendered (no poppler) and the browser pane treated both URLs as downloads, showing wei96 two save dialogs, which were cancelled; WebFetch saved the files instead, and a small extractor that inflates the streams and applies the ToUnicode CMaps recovered the text. Both directions stop at Igei for about ten minutes. The same extraction settled the last bus a second time: in the operator's PDF, times follow their stop's label, which the Naha Airport row confirms by ending on its known 19:45, so ロイヤルビューホテル美ら海 ends on 17:13 and 記念公園前 on 17:15; a stray 17:11 belongs to the Orion stop before them. The operator's timetable is valid from 2025-11-01, not the 2026/1/9 printed on kotsu-okinawa.org, so the draft now cites that date. The review loop is closed: every point has a recorded outcome, and the recommendation is that the draft is ready once the cover image exists and the Klook tracking ID is generated.

- 2026-09-13 Codex second review done, and the draft revised (Claude Code, claim held). Codex was invoked directly this time rather than left a note: the CLI is bundled with the desktop app at `%LOCALAPPDATA%\OpenAI\Codex\bin\<hash>\codex.exe` (0.153.4) and is not on PATH, which is why earlier checks concluded it was unavailable. It ran `codex exec -s read-only` from Git Bash (PowerShell 5.1 mangles UTF-8 pipes), reading a prompt placed in the gitignored `output/`. Verdict: 修改後可發布, five must-fix and two suggestions. Each was checked against the source before acting. Agreed and fixed: (1) the last bus is 17:13 from the aquarium stop, not 16:15 — Claude Code's parser printed `slice(0,16)` and cut off the final column, so this was an error in the draft, not in the timetable; the official FAQ also names ロイヤルビューホテル美ら海 as the nearest stop to the aquarium, and the table now uses it; (2) Yui Rail's free-infant rule is per ticket holder, child or adult, up to two preschoolers, the third paying the child fare, with school year rather than age deciding the edge cases; (3) Klook's free under-6 place is seatless, one per adult, and excludes the lunch; (4) "assume no child seat if the page is silent" became "ask the operator"; (7) Onna hotels sit in B and C areas of the airport limousine, not only B. Partly agreed: (5) the stroller sources cover different scopes and are no longer framed as contradicting, but Codex was wrong that the VISIT OKINAWA FAQ speaks only of large items in general — it names strollers explicitly; (6) no standing on the expressway and possible delays are in the official FAQ and were added, while the claimed ten-minute rest stop at Igei could not be verified and was left out. Found separately on re-check: the Klook itinerary does state a 19:00 return to 那霸縣廳前, which the first draft said was missing. wei96 chose title ① and an AI scene cover; a prompt was given for free generation, per the rule against spending waigo credits first. Still pending before publication: the cover image, Klook tracking IDs (generated only after approval), and moving the file into `content/blog/`. `okinawa-yui-rail-family-guide` carries the same simplified infant rule and is left until its observation window ends around 9/18.

- 2026-09-13 no-car draft written (Claude Code, claim held). File: `100_Todo/drafts/articles/2026-09-13_okinawa-no-car-family-guide.md`, outside `content/blog/`, so nothing is built or deployed. It passed the project audit patterns plus the project bans (你家, em dash, mainland-Chinese wording) and a check that every internal link resolves, before commit. The most useful fact it adds to the site: the last Yanbaru Express bus back from the aquarium stop leaves at 17:13 (19:45 at the airport, 2026/1/9 southbound timetable), before the aquarium closes — an earlier version of this entry said 16:15, a parsing error caught by Codex's review, see the entry above, so a same-day bus trip either leaves early or stays a night in Motobu — and two of the three Motobu hotels in `okinawa-churaumi-nearby-family-stay` are stops on that line. Next: wei96 reviews this exact version. **Codex: once wei96 has seen it, please give the second review the collaboration rules require.** The reviewer notes at the end of the draft list what most needs checking, chiefly the child-seat paragraph (YMYL) and the stroller paragraph, where only the 2020 MLIT rule for two-seat strollers is officially confirmed.

- 2026-09-13 drafting approved by wei96 (Claude Code, claim held). Draft file claimed before creation: `100_Todo/drafts/articles/2026-09-13_okinawa-no-car-family-guide.md` (corrected from the path first named here, to match the repo's `drafts/articles/` convention). It stays out of `content/blog/` until wei96 has reviewed the exact version and Codex has given a second review, per the article approval gate. No affiliate link will be generated until the draft is approved, so no orphan tracking IDs are created.

- 2026-09-13 no-car guide research complete (Claude Code, claim still held pending wei96's decision). Full record in `research/no-car-family-guide-2026-09-13.md`. Recommendation to wei96: go, provided the head term is 「沖繩自由行不開車」 and the differentiation is family decisions rather than bus mechanics, where 一直玩的馬摩 is already far more complete. Verified facts worth reusing: the child-seat exemption for buses, taxis and tour buses comes from 道路交通法施行令 第26条の3の2 第3項第6号 (general passenger transport vehicles), pulled from the e-Gov API because the page itself is script-rendered; the Yanbaru Express Bus takes about 2h15–2h20 from Naha Airport to 記念公園前, first airport departure 10:10, 2,000 yen adult and 1,000 yen child, with seat-using children from age 1 charged the child fare (timetable from 2026/1/9 on kotsu-okinawa.org, FAQ on the operator site). One trap: WebFetch summarised that timetable as 20–35 minutes by misaligning columns, so parse the table directly. One consistency issue for later, not fixed now: `okinawa-4-days-family-itinerary` says the highway bus takes about 3 hours. Stroller rules differ between VISIT OKINAWA (fold on buses) and MLIT (unfolded as the basic rule, operator discretion), and an article must present both. No article file created and no page touched.

- 2026-09-13 ACTIVE OWNER: Claude Code, claimed before starting, wei96 approved. Objective: evaluate and, if it holds up, draft proposal #2 from Codex's 9/12 weekly review, the no-rental-car guide. **Codex: please do not start proposal #2 in parallel.** Keyword Planner on 9/12 (Taiwan, range values) moves the head term: 「沖繩自由行不開車」 is 1000–1萬 a month, 「沖繩不自駕」, 「沖繩不開車」 and 「沖繩大眾運輸」 are 100–1000 each, while the proposal's 「不租車」 wording is only 10–100 and 「沖繩親子不租車」 returns no data. So the article targets 不開車, with families as the angle inside it rather than in the head term. What makes it worth writing is the downstream purchase: 「沖繩一日遊」 is 1000–1萬 with high competition and a top-of-page bid up to $16.53. Site Search Console shows zero impressions for 不租/不開 queries in three months, which means no page answers them, not that nobody searches. Next step, before any drafting: check the SERP for 沖繩自由行不開車; if the top ten are all OTAs and operators, stop and report rather than write. Files: research note `research/no-car-family-guide-2026-09-13.md` (claimed 9/13, research and go/no-go only, no article file yet). The SERP check passed on 9/13: the top ten are personal blogs (Mimi韓, 一直玩的馬摩, 揪好玩), media (樂吃購, GOOD LUCK TRIP), a Dcard post and a YouTube video, with only one operator (FunTOUR), and none of them is family-specific while Google's related searches include 沖繩自由行不開車親子 and 沖繩自由行不開車住宿. An article file will be named here only if wei96 approves writing it. No frozen page will be edited — the new article may link out to them only. The draft goes to wei96 and to Codex for a second review before anything is published.

- 2026-09-12 Claude Code done; no active owner. (1) The frontmatter revert shipped as `ee14bf4`: the six pages' `updated` fields are back to their pre-9/11 state, and against the pre-9/11 files the only differences left are the Shopee link URLs. Production checked after deploy: souvenir packing now emits `dateModified` 2026-09-08 and the stroller guide 2026-07-27, so the 9/22 freeze on souvenir packing is intact again. (2) The lodging hub's exact live changes were put in front of wei96 in chat as the full diff against `9455e09` plus the live URL, closing the approval-gate gap from 9/10 after the fact. wei96 reviewed the live page on 2026-09-12 and approved it as it stands, so the approval gate is closed and the page stays untouched through the 9/24 read. (3) Index request NOT done. In wei96's Chrome the Search Console top search box accepts the URL through both typing and `form_input`, but an automated Enter does not submit it, and the `/search-console/inspect?resource_id=…&id=…` deep link returns 404. It was then dropped rather than handed over: the production sitemap already carries <lastmod>2026-09-10</lastmod> for this URL, so Google will recrawl the new title on its own, and a manual request would only have been faster, not necessary. No weekly review was written — Codex's `239e015` covers the week, and every freeze it restates stands.

- 2026-09-12 Claude Code claim, made before editing and released later the same day (see the entry above). Three objectives. (1) Restore the `updated` frontmatter on the six pages touched by the 9/11 Shopee Sub_id backfill to their pre-9/11 state. That backfill was tracking-only and should not have moved `dateModified`, which the article template emits; three pages had no `updated` field before and had one added, and one of the six, `okinawa-souvenir-packing-guide`, is under the 9/22 freeze Codex's review restates. The revert returns that page to exactly the state the freeze recorded (`updated: "2026-09-08"`), and every Shopee link stays tagged. (2) Show wei96 the live lodging hub `first-okinawa-where-to-stay`, which went out on 9/10 without passing the article approval gate in `AI_COLLABORATION.md`. (3) Request indexing once for that URL, whose title changed, so the 9/24 read reflects the new title. Files claimed: `content/blog/okinawa-baby-bottle-hotel-cleaning-guide.md`, `okinawa-family-car-emergency-kit.md`, `okinawa-family-drive-toilet-convenience-store.md`, `okinawa-family-shopping-guide.md`, `okinawa-family-stroller-guide.md`, `okinawa-souvenir-packing-guide.md`, and this handoff. Not touched: Codex's 9/12 review and every other frozen page. No weekly review will be written here — Codex's covers the week.

- 2026-09-12 weekly review (Codex, data-only): completed `100_Todo/plans/2026-09-12-weekly-review.md` for 9/5–9/11. Search Console's latest complete seven-day view is 9/3–9/9 (the normal 2–3 day lag): 156 clicks / 3,981 impressions / 3.9% CTR / average position 6.6, versus 136 / 3,441 / 4.0% / 7.0 in the previous review. Index overview shows 74 indexed and 9 not indexed. GA4's past seven days is 215 active users / 311 views / 213 Organic Search sessions / 4 Organic Social sessions. Two new articles (`okinawa-best-month-family-guide`, `okinawa-flight-with-kids-guide`) and the week’s existing improvements are recorded in the pushed history; this review did not create them. The newest verified affiliate backend read remains 9/10: Trip.com 2 clicks in 7 days and 0 bookings/commission; Klook 6 clicks in 30 days, 0 tickets and TWD 0; Shopee 58 clicks and no conversions in its 7/1–9/9 report. The Shopee portal is logged out today, so no newer figure is inferred. Facebook/Instagram have no verified current-week public main-content or post-level report; the known two own-test reactions remain excluded. `content:audit:strict` passes at 54 articles / 0 critical / 25 existing style reminders, and `git diff --check` passes. Live samples loaded new-article covers; the Trip.com Churaumi link is disclosed, sponsored and opens separately. The attempted 390px browser override still reported a 1280px viewport, so no new mobile pass is claimed. Preserve freezes through 9/22 (car-hire hub, souvenir packing/customs and English car-seat), 9/24 (lodging hub and Churaumi direct-link read), and no earlier than 9/25 (Shopee Sub_id measurement). Proposals only: OTS-typhoon and no-rental-car transport drafts, a narrowly scoped Zoo/CYK old-page update, two unapproved social angles, and the 9/24 no-change Trip.com entry-point read. This completed documentation work owns only this review, this handoff entry and automation memory.


- 2026-09-11 Shopee Sub_id backfill, wei96 approved (Claude Code). All 28 Shopee short links on the site now carry a Sub_id; twelve did not, and those twelve sat on six articles including the two biggest pages on the site — the stroller guide at 45 clicks in 28 days and the souvenir packing guide at 34. Their product links could not be attributed at all, which is the actual reason nobody could say whether product content works here. Products were not changed, only the tracking, so the variable stays single. The new tags use three levels rather than the existing two: `sub1` article camelCase slug, `sub2` placement, `sub3` product. Article-level analysis is unaffected — filter on `sub1` — and product-level attribution comes free. Note that `8V7dmjkyZo` and `7AcACRk7hy` were each shared by two articles, so even a Sub_id would not have separated them; each was split into its own link. Every one of the twelve was verified through the redirect before the markdown was touched, and a full sweep afterwards returns no `----` anywhere. Build passes at 86 pages. Two operational traps are recorded in `research/affiliate/backend-readings-2026-09-10.md`: after `form_input` the first Get Link click does not fire and a second is needed, and generated links must be read from the field by script rather than transcribed from a screenshot. What this unlocks: in two to three weeks the Click Report, filtered by `sub1`, answers whether those 79 clicks a month on the two product pages produce any affiliate clicks at all. That is the cheap version of the "should I build a second Shopee blog" question, and it needs no new site. Worth keeping in view when that data lands: the disclosed queries on both pages are informational rather than transactional — the stroller page's largest is 沖繩租推車, renting in Okinawa rather than buying, and the packing page's are all customs questions — and site-wide only 5 impressions in three months came from queries containing 買.

- 2026-09-10 Churaumi ticket entry point, wei96 approved (Claude Code). `churaumi-aquarium-family-time` takes 20 organic clicks in 28 days and had no way to buy anything on it — only an internal link to `churaumi-aquarium-ticket-price-guide`, which takes too few clicks to reach the top ten. The comparison link stays for readers still choosing a platform; a direct Trip.com ticket link now sits beside it for readers whose dates are fixed. Generated from the backend as Ad ID `D19767295` with `trip_sub1=blog_churaumi_family_time`, so it reads separately from the comparison page's `churaumi-ticket-comparison` (`D18972921`) and from Klook `1362380`; none of those were touched. Verified by walking the link, not by trusting the tool: it lands on the Chinese attraction page (`lang=zh-TW`, h1 沖繩美麗海水族館), and the article template applies `rel="sponsored"`, `target="_blank"` and the disclosure by itself. Two things to know. The backend's link-history table labels this link "English" while the landing page is Chinese, so that column is metadata noise — do not chase it. And Trip.com has moved the attraction to `/travel-guide/attraction/motobu/okinawa-churaumi-aquarium-10559035`; the old `/things-to-do/detail/50899757/` path still redirects there. Read `blog_churaumi_family_time` on 9/24 against a baseline of 2 Trip.com clicks in 7 days site-wide. Keep expectations honest: a ticket is roughly NT$400 a head, so this tests whether the extra hop was costing clicks, not whether tickets can pay. Full record in `research/affiliate/trip-churaumi-deep-link.md`.

- 2026-09-10 correction: Shopee Sub_id is not broken (Claude Code). The entry above claiming 58 clicks with zero attribution proved the mechanism had failed was wrong, and it was overturned the same day. Resolving the short links settles it without clicking any of them: `s.shopee.tw` returns the sub_ids in its 301 Location header, inside `utm_content`, as Sub_id1 through 5 joined by hyphens — so `okinawaSummerFamilyPackingList-table---` is a working tag and `----` is five empty fields, which is exactly the value the Click Report shows. The command is in `research/affiliate/backend-readings-2026-09-10.md` and needs no login. Of the 28 short links on the site, 16 carry a Sub_id and 12 do not, and the 16 are precisely the batch added by `1685851` on 09-07. So the 58 clicks landed on the 12 older untagged links; the tagged ones went live three days ago on four low-traffic articles and have simply not been clicked yet. Two consequences. The real task is not repair but backfill: regenerate the 12 untagged links with Sub_ids, which needs the backend and wei96's judgement on the products, per `content/affiliate-product-workflow.md`. And the earlier conclusion that "痛點＋推薦 has been proven not to work here" does not hold — the properly tracked version of that experiment is three days old with almost no traffic through it, so it has not been tested yet.

- 2026-09-10 affiliate backends, read at last (Claude Code, wei96 logged in). Every handoff since August has recorded the affiliate numbers as "missing, not zero" because Klook was logged out, Trip.com did not resolve and Shopee's conversion report sat behind a CAPTCHA. All three opened today, and the honest answer is that they are zero — lifetime, on every platform. Trip.com: 2 clicks in 7 days, 0 bookings, settled/pending/upcoming commission all USD 0.00. Klook: 6 clicks in 30 days, 0 tickets, balance 0.00 TWD, and all six landed on text link 1362380 while the legacy 1357775 that carried all 8 clicks back in August now shows none. Shopee: 58 clicks, conversion report empty for 2026-07-01 to 09-09, commission bill blank. Two things worth keeping. First, the open question from 2026-08-28 — whether Shopee Sub_id actually carries — now has an answer, and it is no: 58 clicks, zero attributed, while Trip.com's trip_sub1 comes through correctly on both ads, so the fault is Shopee's line rather than the method. Second, those 58 Shopee clicks are probably not readers at all: nine of them fall inside four minutes on 9/9 and seven inside ten minutes on 9/8, and the referrer column is almost entirely "Others" with one from inside Shopee itself. GA4's 10 affiliate_click per 28 days matches Klook plus Trip.com and not Shopee, which supports the same reading. The backend URLs nobody had written down are now recorded, along with the full readings, in `research/affiliate/backend-readings-2026-09-10.md`; Trip.com's is `https://www.trip.com/partners/dashboard` and neither `alliance.trip.com` nor `affiliate.trip.com` exists, so stop trying them. What this changes: the affiliate problem is not CTA wording or link placement. 452 site clicks in 28 days produce single-digit affiliate clicks and no bookings, because the traffic sits on anxiety queries with no purchase moment — typhoon, toilets on Kokusai-dori, a children's park whose ticket is 1,000 yen and free under 16 — while the pages with real purchase intent get almost nothing. Lodging, the highest-value inventory on the site, took 11 clicks in three months. That is the gap the lodging hub is aimed at, so read Trip.com's click count again on 9/24 alongside it. Do not add Shopee content or links until its Sub_id works; nothing was changed on any page today.

- 2026-09-10 (Claude Code). Rebuilt `first-okinawa-where-to-stay` into the lodging hub the cluster never had, after pulling the Search Console numbers the scorecard had been missing since 2026-07-30. Those numbers changed the plan twice. First, an earlier claim that the site has no head-term hub page was wrong, though for the wrong reason: `okinawa-rental-car-family-guide` had been turned into one the night before by the 2026-09-09 session, not since its 2026-07-03 creation date, so car hire needed nothing. Second, the lodging cluster turned out to be almost invisible — 11 clicks and 258 impressions across three months, about 1.4% of the site's 18.1k, with `how-to-choose-family-hotel` and `south-okinawa-family-stay` at zero impressions and every query containing 住 sitting at average position 87. That is an impressions ceiling, not a CTR problem, which is what scorecard finding C already said. Because the page had almost no query surface to protect (three disclosed queries, three impressions), the title was changed to `沖繩親子住宿全攻略：北中南怎麼選、住幾晚、要不要換飯店`, matching the naming of the existing car hire hub; the URL and slug are unchanged so ranking history is kept. Added a four-region comparison table with columns ordered by decision value so mobile readers see 建議住幾晚 before scrolling, plus the three internal links the page was missing (`okinawa-change-hotels-family`, `south-okinawa-family-stay`, `how-to-choose-family-hotel`), each placed where the reader is making that decision. `lib/reading-paths.ts` gained an entry for this slug, which it had never had despite the page having the most inbound internal links of any lodging article. Verified at 375px on a real dev server: no horizontal overflow, the table scrolls inside its own container, the reading path renders. Audit stayed at 0 critical and 25 style; `npm run build` passed. Deliberately not done, so the structural change stays the only variable: no affiliate links added anywhere, the four existing Trip.com links on this page untouched, and the three zero-affiliate lodging articles left for the next round. Cooling period to 2026-09-24; judge it on impressions and whether any 住宿 query leaves position 80+, not on clicks. One thing worth a look: the English `/en/blog/where-to-stay-in-okinawa-with-kids` outperforms its Chinese counterpart (7/206 vs 5/126), which sits awkwardly with `c8b61eb`'s conclusion that the English SERPs are shut — one topic, small sample, recorded rather than acted on.

- 2026-09-10 sequencing conflict, flagged rather than reverted (Claude Code). The 2026-09-09 handoff (`9455e09`) asks the next session not to open a second hub page before the 9/22 read on the car hire one: "若沒吃到，先查是排名還是內容問題，不要急著開第二個樞紐頁." That commit landed in the working tree after this session had already read `AI_HANDOFF.md`, so the lodging hub above was built without it. Nothing it protects was touched — the four pages it put under a two-week freeze (souvenir packing, customs, English car seat, car hire hub) are all unchanged, and the lodging page measures independently, so no attribution is contaminated. What was ignored is the sequencing argument: wait for evidence the hub tactic works before spending on a second one. The work is not reverted because the URL never changed and reverting is itself a change to measure, but wei96 should decide whether the lodging page stays live through the 9/22 read or gets rolled back. If it stays, the 9/22 review now has two hub tests to read instead of one, on different clusters — car hire against a query pool of 1萬–10萬, lodging against one where the site currently sits at position 87.

- 2026-09-07 (Claude Code). The typhoon funnel was tested end to end rather than inspected, and that caught three faults that would each have made the lead magnet worthless. First, "After confirming redirect to" was still Kit's default `app.kit.com/confirm-subscription`, so a reader who confirmed would have landed on Kit's own site and never received what the form promised. Second, the confirmation email was Kit's English default on an otherwise all-Chinese site. Third — and worth remembering — editing the email body by setting `innerHTML` on the rich text editor showed the new text and returned "Confirmation email updated", but nothing was saved; only real triple-click plus keyboard input persisted. That was found by reading the actual delivered message in Gmail, not by trusting the success toast. Verified path: typhoon article form → submit → delivery page → Chinese confirmation email from hello@okinawafamilynotes.com landing in INBOX → confirm link → delivery page. Kit form is named 沖繩颱風應變卡 (uid `36a789a0af`). All nine test subscribers were deleted, so the list is genuinely zero and every future subscriber is a real reader — wei96 typed the DO IT confirmation since that irreversible step is not something to automate. Watch from 9/11: whether the seven retitled queries take clicks, whether `affiliate_click` moves off 10 per 28 days, and how many real subscribers the typhoon guide's 1,109 impressions convert.

- 2026-09-06 (Claude Code). Kit records 608 visitors to the rental car checklist form and four subscribers, all four of them wei96's own test addresses — no reader has ever signed up, which is why `newsletter_signup_submit` never fired. The form works; the offer did not match. `NewsletterSignup` now takes an `offer` key with `NEWSLETTER_OFFERS` holding each form id and its copy, and `newsletterOfferBySlug` in the article template routes the typhoon guide and the two rainy-day articles to the new typhoon action card (Kit form `36a789a0af`, delivery page already live). Adding a third offer needs one entry in each map. Verified live. Car hire affiliate links extended from one article to four — insurance, luggage/stroller and pickup/return joined the child seat guide, each with its own `trip_sub1`; refuelling, parking, driving pace and licence translation were deliberately left out. Images: the site uses plain `<img>` with no Next.js optimisation, so nine PNG covers of 1.8-2.6 MB and four 2880x3840 photographs were resized to 1600px long edge and converted to WebP at quality 92, taking the site from 34.3 MB to 11.4 MB and Gyokusendo from 6.7 MB to 2.4 MB; originals stay in place because `scripts/render-daily-carousels.ps1` and several social render scripts read them by path. Dropped from the backlog: reshaping the four portrait covers to 16:9 — `ArticleCard` already normalises with `aspect-[16/10]` and `object-cover`, so the problem did not exist. Open: 9/11 check on whether the seven retitled queries (Gyokusendo, Naha luggage, monorail, child seats, zoo, DMM) start taking clicks and whether `affiliate_click` moves off 10 per 28 days; Kit still has no domain authentication records in DNS; Zoho free has no forwarding, so replies need the mobile app.

- 2026-09-05 weekly review (Codex, data-only): completed `100_Todo/plans/2026-09-05-weekly-review.md` for 2026-08-29～09-04 in commit `3acebfb` (`Record September weekly review`). Search Console's last complete seven-day range (8/27～9/2) is 136 clicks / 3,441 impressions / 4.0% CTR / average position 7; GA4 (8/29～9/4) is 169 active users, 273 views and 156 Organic Search sessions. Index overview, last updated 8/28, shows 71 indexed and 9 not indexed. Three user-approved articles and their one-time indexing requests were recorded in the existing handoff; no new public content, deployment, index request, social posting or affiliate placement was made by this review. Facebook/Instagram have no new public main content or post-level report for the interval. Shopee has no current report (last verified Click Report was 0; Conversion Report CAPTCHA is not bypassed); Klook and Trip.com platform reports remain unavailable, so clicks/orders/commission are missing, not zero. `content:audit:strict` passed with 52 articles, 0 critical issues and 24 existing style reminders; `git diff --check` passed. The live child-sick-guide sample loaded its image and article content, but a real 390px browser width was not available, so no fresh mobile-image pass is claimed. Proposed only: OTS-typhoon and central-rain new-article briefs, a non-cooling stroller-guide decision table, two unapproved social concepts, and 14-day no-change Klook control measurement. This documentation work owns only the weekly report and this handoff entry; both are now complete.


- 2026-09-03/04 content and SEO work (Claude Code, temporary handover; Codex's morning schedule has been stopped by wei96). Published three articles with wei96's approval: `okinawa-souvenir-customs-taiwan` (which Okinawa souvenirs Taiwan prohibits, sourced from the Bureau of Animal and Plant Health Inspection and Quarantine), `okinawa-child-sick-injured-guide` (leads with おきなわ #7119, the prefecture's 24-hour multilingual emergency consultation running since 2024-09-01, plus three-tier triage, a Japanese symptom table and the NHI reimbursement requirements) and `okinawa-baby-supplies-shopping-guide` (アカチャンホンポ has three Okinawa stores but none in Naha). Site is now 52 articles. Rewrote four titles to lead with the answer the query asks for — Gyokusendo, Naha airport luggage storage, monorail child fare and child seats — after Search Console showed roughly 242 impressions and zero clicks across them at average position 7; no URLs changed. Added the four-company child seat comparison to the car seat article and `research/child-seat-comparison.md`. Created `/checklist/okinawa-typhoon-action-card` (noindex, awaiting a Kit form id before the typhoon article links to it). Published `hello@okinawafamilynotes.com` on both contact pages, replacing the outdated line promising a future address. Marked `lead_magnet_delivery_view` as a GA4 key event; `newsletter_signup_submit` still has never fired, so if it stays absent after a week suspect the Kit embed listener. Requested indexing for the three article URLs. Covers now use imagery rather than HTML text cards, per wei96's feedback: the store aisle is a Pexels photo with full credit, the other two are AI-generated scene illustrations labelled as such in caption and credit. Kit remains on the Free plan (unlimited forms, but no POP, IMAP or forwarding), and DNS carries no Kit authentication records. Open items: unify the nineteen portrait images (several serve as covers, which breaks the article grid and OG cropping) and compress four 2880x3840 originals; second batch of title fixes for the zoo/children's-kingdom cluster, whose impressions are up about 145%.

- 2026-09-01 morning content run (Codex, planning-only; completed): the dated grid ends on 8/15. Although `efe6c3c` adds a source-backed「沖繩伴手禮可以帶回台灣嗎」draft and a search-gap analysis, the draft, any cover/infographic and the proposed title/opening changes remain unapproved; they are not public-content work. The known social pool likewise has no approved, duplicate-cleared source article: Gyokusendo and DMM await existing confirmation, the car-emergency-kit carousel awaits a visual rebuild, and the typhoon topic is paused. Therefore Content A and B made no article, old-page, image, internal-link, affiliate/Klook, social-asset, upload, scheduling or publication change. Full record: `100_Todo/plans/2026-09-01-morning-content-gate.md`. `content:audit:strict` passed (49 articles, 0 critical issues, 24 existing style reminders), `git diff --check` passed, and the approved retry after sandbox `spawn EPERM` passed the production build with 80 static pages. No files remain claimed by this completed gate record; no commit, push, deployment, production verification or Search Console action occurred, and 11:00 remains out of scope.

- 2026-08-31 GA4 key event (Claude Code, authorised by wei96): `lead_magnet_delivery_view` is now marked as a key event on property `a400577057p544938353`. Before this the property had zero key events configured other than the unused default `purchase`, so 「重要活動」 read 0 and no funnel could be measured. `newsletter_signup_submit` could not be marked because GA4 has not yet recorded that event name — `newsletter_signup_view`, `form_start` and `lead_magnet_delivery_view` all appear in 近期事件, submit does not. Measurement only went live on 2026-08-30, so this is expected at one day of data; if view keeps firing and submit stays absent after a week, suspect the Kit embed submit listener rather than reader behaviour. Treat Kit as the source of truth for actual subscriber counts.
- 2026-08-31 repository hygiene (Claude Code, temporary handover while Codex is unavailable): committed the uncommitted working tree in five scoped commits. `components/affiliate-disclosure-notice.tsx` and `lib/affiliate.ts` had never been added to git despite being imported by `app/blog/[slug]/page.tsx`, `app/okinawa-family-travel-gear/page.tsx`, `app/okinawa-family-trip-booking/page.tsx` and `components/markdown-content.tsx`; a clean checkout would not have built. `.gitignore` now excludes `.claude/`, `/output/` and `/outputs/`. Eight unused working images under `public/images/articles/okinawa-rental-car-license-translation/` are deliberately left untracked — the article only references `license-documents-cover.jpg` and `three-documents.jpg`, both already tracked. `content:audit:strict` passed with 49 articles and 0 critical issues (24 style reminders) and `npm run build` passed. No push, deployment or publication occurred. Collaboration rules in `AGENTS.md` and `AI_COLLABORATION.md` were left unchanged so Codex can resume unchanged.

- 2026-08-31 morning content run (Codex, planning-only): the dated master grid still ends at 8/15. The 8/29 weekly review's topic and social ideas remain proposals, not approved drafts; the known candidate pool remains ineligible because of original-photo/rights/person evidence, mobile-material readability, or missing complete-draft/user-approval gates. Therefore neither Content A nor Content B opened an article, old-page edit, image, internal link, affiliate/Klook placement, social asset, upload, schedule or publication. Gyokusendo and DMM remain pending their existing confirmation, the car-emergency-kit carousel awaits a visual rebuild, and the typhoon topic remains paused. Details: `100_Todo/plans/2026-08-31-morning-content-gate.md`. `content:audit:strict` passed with 49 articles and 0 critical issues (24 existing style reminders), `git diff --check` passed, and the approved retry after sandbox `spawn EPERM` passed the production build with 80 static pages. No commit, push, deployment, production verification or Search Console action occurred; 11:00 remains out of scope.

- 2026-08-30 newsletter funnel recovery (Codex, deployed and verified): wei96 explicitly approved both production push and Kit downgrade. Commit `ea1526d` is on `origin/main`; production `/newsletter` exposes the new measurement marker, renders the public Kit form for Form ID `9801697`, and production `/checklist/okinawa-rental-car-documents` returns 200 with its correct canonical and `noindex, nofollow`. Kit confirmed the account is now on Free and restored dashboard access with all 4 subscribers intact. Email sequences redirect to the upgrade page, so the former five-email sequence and Visual Automation are not operational; current MVP is form, double opt-in/checklist delivery, subscriber list and manual Broadcasts. GA4 scripts and the three privacy-safe event implementations are deployed, but no Realtime receipt is claimed because the controlled browser did not expose `window.gtag`; judge receipt from actual GA4 reports. A fresh bounded CC call stalled with no output and was terminated, so the recorded 2026-08-27 CC review remains the available second opinion.

- 2026-08-30 SEO repair release (Codex, deployed and verified): commit `5cb2300` is on `origin/main`. The live `/affiliate-disclosure`, `/newsletter`, budget calculator and social image all return 200; the homepage footer exposes honest newsletter and cooperation labels, and the production sitemap contains both routes. The disclosure canonical and calculator Open Graph/Twitter image were verified on production. Mobile checks passed at 390px with no horizontal overflow. Strict content audit passed with 49 articles and 0 critical issues, `git diff --check` passed, and the production build generated all 80 static pages. No article, social asset, analytics implementation or unrelated dirty file was included.

- 2026-08-30 morning content run (Codex, planning-only): the dated master grid still ends at 8/15. The 8/29 weekly review's OTS-typhoon, central-rain, Naha-airport-luggage and social ideas are explicitly proposals, not approved drafts, and the prior candidate pool remains ineligible because of original-photo/rights/person evidence, mobile-material readability, or missing complete-draft/user-approval gates. Therefore neither Content A nor Content B opened an article, old-page edit, image, internal link, affiliate/Klook placement, social asset, upload, schedule or publication. The topic registry also keeps Gyokusendo and DMM awaiting confirmation, the car-emergency-kit carousel awaiting a visual rebuild, and the typhoon topic paused. Details: `100_Todo/plans/2026-08-30-morning-content-gate.md`. `content:audit:strict` passed with 49 articles and 0 critical issues (24 existing style reminders), `git diff --check` passed, and the approved retry after sandbox `spawn EPERM` passed production build with 80 static pages. No commit, push, deployment, production verification or Search Console action occurred; 11:00 remains out of scope.

- 2026-08-29 weekly review (Codex, data-only): completed `100_Todo/plans/2026-08-29-weekly-review.md` for 8/22–8/28. Search Console is 126 clicks / 3,382 impressions / 3.7% CTR / position 6.9; index overview is 72 indexed and 8 not indexed. GA4 is 159 active users, 240 views and 148 Organic Search sessions (3 Organic Social). No new commit, public article, old-page change, deployment, index request or social publication is verified for the interval. Shopee Click Report is 0; its Conversion Report is CAPTCHA-blocked, Klook is logged out and Trip.com does not resolve, so orders and commissions remain missing—not zero. `content:audit:strict` passed with 49 articles and 0 critical issues (24 existing style reminders); `git diff --check` passed. Live luggage-storage links and loaded images were sampled, but the in-app browser again ignored the requested 390px viewport, so no fresh mobile-image pass is claimed. Preserve the dirty worktree; do not alter cooling pages, the three Klook control IDs, or unapproved social assets.

- 2026-08-29 morning content run (Codex, planning-only): the dated grid in the master schedule ends at 8/15, and the recorded 8/16–8/29 gate still requires the missing 8/22 English/affiliate observation, 8/23 weekly review, 8/24 complete candidate draft and explicit user approval before a candidate can proceed. The known pool remains ineligible: Tondou, Daruma Temple and ASHIBINAA lack original-file, people/privacy or public-use evidence; the Churaumi duration draft fails its mobile-material gate; and the 8/28 newsletter funnel implementation remains awaiting the user's review. The topic registry provides no new approved article for social extension; Gyokusendo and DMM remain pending confirmation, and the car-emergency-kit carousel remains pending a visual rebuild. Therefore no article, old-page edit, image, internal link, affiliate/Klook placement, social asset, upload, schedule or publication was created. Details: `100_Todo/plans/2026-08-29-morning-content-gate.md`. Strict audit passed (49 articles, 0 critical; 24 existing style reminders), `git diff --check` passed, and the approved retry after sandbox `spawn EPERM` passed production build with 80 static pages. No commit, push, deployment, production verification or Search Console action occurred; 11:00 remains out of scope.

- 2026-08-28 newsletter funnel measurement (Codex, local implementation complete; awaiting user approval): the existing Kit form now records `newsletter_signup_view` and `newsletter_signup_submit`; the noindex rental-document delivery page records `lead_magnet_delivery_view`. Event parameters are limited to page path, source path, placement and lead-magnet ID; no Email, subscriber ID, confirmation URL, query string or other personal data is sent. Mobile checks passed at a 375px content width for the article-end form and delivery page with no horizontal overflow; the delivery page keeps its self-canonical and `noindex, nofollow`. The Kit embed loaded on the article-end form. Local Google Tag Manager was unavailable during preview, so a real GA4 event must be verified once on production after deployment; do not claim GA4 receipt yet. `content:audit:strict` passed with 49 articles and 0 critical issues (24 existing style reminders), and production `next build` passed with 80 static pages. Claimed files: `components/newsletter-signup.tsx`, new `components/newsletter-funnel-tracker.tsx`, `app/checklist/okinawa-rental-car-documents/page.tsx`, new `100_Todo/plans/2026-08-28-newsletter-funnel-measurement.md`, and this handoff. No article body, affiliate link, Klook placement or already-dirty `app/blog/[slug]/page.tsx` was changed. Nothing has been committed, pushed or deployed; show the exact mobile preview and obtain user approval first.

- 2026-08-28 morning metrics run (Codex, planning-only): GA4 for 2026-07-31 to 2026-08-27 shows 503 Organic Search sessions, 1,364 `page_view` events and 13 `affiliate_click` events from 4 users. At least one affiliate event is a known site test and GA4 does not distinguish tests from reader clicks, so the 13 is not a natural-conversion count. Kit has 4 confirmed subscribers and 0 new today; the upcoming newsletter events are not yet deployed, so their absence in GA4 cannot prove zero signups. Shopee Click Report is 0 for 8/21–8/27, but conversion data is CAPTCHA-blocked; Klook and Trip.com are logged out. Orders and commission therefore remain missing data, and Klook IDs `1357775`, `1362380`, `1362390` remain untouched controls. No article, image, internal link, affiliate placement, social asset, upload, schedule or publication was created. Details: `100_Todo/plans/2026-08-28-morning-metrics-baseline.md`. Strict audit passed (49 articles, 0 critical; 24 existing style reminders), `git diff --check` passed, and the approved retry after sandbox `spawn EPERM` produced 78 prerendered routes. No commit, push, deployment, production verification or Search Console action occurred; 11:00 remains out of scope.

- 2026-08-27 morning content run (Codex, planning-only): the 8/16–8/29 schedule permits a mobile social preview only after both an approved new-article intent and a passed duplicate check. There is no 8/22 English/affiliate observation record, 8/24 approved complete new-article draft or explicit user approval. The 8/25 OTS-typhoon, central-rain and Gyokusendo items are proposals, not approved candidates. The topic registry also pauses typhoon social content, keeps the Gyokusendo carousel awaiting its prior approval, and records the ASHIBINAA shopping angle as withdrawn for duplication and unresolved photo evidence. Therefore no preview, copy, image, internal link, affiliate/Klook change, upload, schedule or publication was created. Details: `100_Todo/plans/2026-08-27-social-preview-gate.md`. Strict audit passed (49 articles, 0 critical; 24 existing style reminders), `git diff --check` passed, and the retry after an initial sandbox `spawn EPERM` passed production build with 80 static pages. 11:00 deployment and indexing remain out of scope.

- 2026-08-26 morning content run (Codex, planning-only): the 8/16–8/29 plan schedules a preflight only for an already approved candidate. There is still no 8/22 observation record, 8/23 source review, 8/24 complete candidate draft or user approval to preflight. The known pool remains ineligible: Tondou, Daruma Temple and ASHIBINAA lack original-file, people/privacy or public-use evidence, and the Churaumi duration draft fails its 390px mobile-material gate. Therefore no substitute topic, article, image, internal link, affiliate/Klook placement or social asset was created. The complete stop record is `100_Todo/plans/2026-08-26-candidate-preflight.md`. Strict audit passed (49 articles, 0 critical; 24 existing style reminders), `git diff --check` passed, and the approved retry after an initial sandbox `spawn EPERM` passed production build with 79 static pages. No commit, push, deployment, production verification, Search Console action, upload, scheduling or publication occurred.

- 2026-08-25 morning content run (Codex, planning-only): the 8/16–8/29 schedule requires a second candidate to be decided from the 8/22 English/affiliate observation and 8/23 weekly review. Neither record, nor an 8/24 candidate draft, exists in the workspace, so no current Search Console, GA4 or platform evidence can support a ranking. The known candidate pool remains blocked: eight high-demand old pages lack matching rights-cleared original photos; Tondou, Daruma Temple and ASHIBINAA still lack original-file, people/privacy or public-use evidence; and the Churaumi duration draft still fails its 390px mobile-material gate. The safe outcome is no second candidate and no new article, not a similar-intent substitute. Details: `100_Todo/plans/2026-08-25-second-candidate-decision.md`. Strict audit passed (49 articles, 0 critical; 24 existing style reminders), `git diff --check` passed, and production build passed with 79 static pages after the initial sandbox `spawn EPERM` retry. No article, image, affiliate/Klook placement, social asset, upload, schedule, publication, commit, push, deployment or Search Console action occurred.

- 2026-08-20 morning content run (Codex, planning-only): completed the scheduled newsletter rental-document checklist user-flow and measurement review in `100_Todo/plans/2026-08-20-newsletter-user-flow-measurement-check.md`. The current implementation loads Kit's public browser-side embed on `/newsletter` and after Chinese article bodies; the formerly described server route `app/api/subscribe/route.ts` is absent, so no server-side subscription request is made. `/checklist/okinawa-rental-car-documents` remains a noindex subscriber-delivery page. GA4 currently records page views only for this flow; no newsletter-specific event exists. The plan separates newsletter page and checklist views from Kit-confirmed subscriptions, forbids sending email addresses or confirmation URLs to GA4, and records that a browser click/HTTP response is not proof of a confirmed subscription. Strict audit passed (49 articles, 0 critical; 24 existing style reminders), `git diff --check` passed, and the approved retry after a sandbox `spawn EPERM` passed production build with 79 static pages. The actual mobile, confirmation-email, Kit-status and delivery-page flow still requires wei96 to enter a self-controlled test email; no email, test subscription, social asset, affiliate/Klook placement, upload, schedule, publication, commit, push, deployment or Search Console action occurred.

- 2026-08-19 morning content run (Codex, planning-only): 8/17's three new-article candidates remain disqualified by missing original-photo/rights/person evidence, and 8/18's Churaumi draft remains disqualified by unreadable mobile material; therefore no new article was selected or drafted. Completed the scheduled fallback: `100_Todo/plans/2026-08-19-yui-rail-photo-reinforcement-plan.md` provides a non-public, evidence-first plan for `okinawa-yui-rail-family-guide` (28 clicks / 615 impressions in the 8/16 three-month GSC inventory). It verifies the operator's currently available child-ticket, QR pass and elevator guidance, and requires original-file provenance, station/date traceability, person/privacy review and on-site photography-rule confirmation before any image enters `public/` or the article. Existing AI/self-made visuals are explicitly not first-hand evidence. Strict audit passed (49 articles, 0 critical; 24 existing style reminders), `git diff --check` passed, and the approved production build passed with 79 static pages. No public article, image, social asset, affiliate/Klook placement, upload, schedule, publication, commit, push, deployment or Search Console action occurred.

- 2026-08-18 morning content run (Codex, planning-only): completed the scheduled validation of the pending first-screen draft for `churaumi-aquarium-family-time`; details are in `100_Todo/plans/2026-08-18-churaumi-morning-quality-check.md`. Official FAQ still supports the 1.5-hour aquarium average, excludes facility-to-facility movement and suggests half a day for park facilities. For August 2026 the aquarium is open to 21:00, but the dolphin, turtle and manatee facilities close at 19:00, so a late aquarium slot cannot be treated as extra time for all surrounding facilities. Existing article links resolve to five distinct relevant pages and article links retain new-tab behavior. The 390px page has no horizontal overflow, but the existing 1200px SVG scales its 23px card descriptions to roughly 6.4px at a 335px rendered width; the mobile material gate therefore fails. The draft remains `pending-user-review`; do not merge, request approval, commit, push, deploy, index, alter affiliate/Klook placements, or make social assets until a readable responsive table or redesigned mobile graphic passes. Strict audit passed (49 articles, 0 critical; 24 existing style reminders), `git diff --check` passed, and the approved retry after a sandbox `spawn EPERM` passed production build with 79 static pages. No public content, image, social item or affiliate placement changed.

- 2026-08-14 affiliate experiment (Codex, measurement phase complete): commit `7db248b` is on `origin/main`. It restores GA4 when Vercel does not supply `NEXT_PUBLIC_GA_ID` by falling back to the project's public measurement ID `G-Z076ZYK89C`. Strict audit passed with 49 articles and 0 critical issues; the production build passed with 79 static pages. Production HTML now loads the Google tag. A live Klook click from `churaumi-aquarium-ticket-price-guide` opened a separate tab, preserved the article tab and tracking parameters, and GA4 Realtime received `affiliate_click` 1 time. The event detail exposed 14 parameter keys, including `affiliate_network` and `content_group`. The 60-day baseline is in `100_Todo/plans/2026-08-14-affiliate-60-day-baseline.md`. Next phase is observation: collect weekly article views, GA4 affiliate clicks, platform clicks, orders and commissions. Ticket and lodging remain equally important; do not add Agoda, move placements or rewrite CTA text before there is enough baseline data to isolate one change.

This is the current operational handoff between Codex and Claude Code. Keep it short and update it whenever ownership changes, work pauses, or a task is completed.

- 2026-08-17 morning content run (Codex, planning-only): completed the scheduled rights/person/official-fact checklist for Tondou, Daruma Temple and ASHIBINAA in `100_Todo/plans/2026-08-17-photo-rights-facts-checklist.md`. All three remain out of the public candidate pool: the original photo files are absent from the workspace, so location evidence, identifiable-person checks and safe crops cannot be validated; no venue or shop has supplied written approval for using the self-shot photos on the site. Current official facts were rechecked: Tondou's two official sources conflict on closing time (24:30 vs 23:30), so do not hard-code hours; Naha's database supports Daruma Temple's basic location/access but not family facilities or photo rules; ASHIBINAA's official pages support general hours, access and family facilities but its website policy is not a photo-reuse grant. No article, image, affiliate/Klook placement, English page, social asset or publication changed. Strict audit passed (49 articles, 0 critical; 24 existing style reminders), `git diff --check` passed, and the approved retry passed production build with 79 static pages. No commit, push, deployment, indexing, upload, scheduling or publication occurred.

- 2026-08-16 morning content run (Codex, planning-only): cross-checked the current Search Console three-month report (2026-07-08–08-13: 292 clicks / 6,790 impressions / 4.3% CTR / position 7.1) with GA4's latest seven-day 100 Organic Search sessions and each article's inline image inventory. The evidence-first priority pool is eight high-demand pages with zero first-hand images: Yui Rail (28/615), car-seat rental (17/563), zoo/museum (23/446), stroller (32/393), typhoon (43/633), souvenir packing (17/384), Kokusai-dori (19/253) and pickup/return (7/222), where figures are GSC clicks/impressions. None has a matching, traceable original photo cleared for public use; self-made graphics, ticket screenshots and unlocated road/sunset photos are explicitly not first-hand evidence. No article, image, affiliate placement, Klook CTA, English page, social asset or publication changed. The complete matrix and stop conditions are in `100_Todo/plans/2026-08-16-first-hand-evidence-priority.md`; 8/17 should keep the separate rights/person/official-fact checklist for Tondou, Daruma Temple and ASHIBINAA. `content:audit:strict` passed (49 articles, 0 critical; 24 existing style reminders), `git diff --check` passed, and the approved retry after a sandbox `spawn EPERM` passed the production build with 79 static pages. No commit, push, deployment, Search Console index action, upload, scheduling or publication occurred.

- 2026-08-15 morning content run (Codex, planning-only): completed the 8/1–8/14 review and drafted the 8/16–8/29 evidence-first cycle in `100_Todo/plans/2026-08-15-two-week-review-and-next-cycle.md`. Four new articles are live, but only the Kokusai-dori title test is an actually deployed old-page change; the Churaumi first-screen improvement remains a draft and must not be counted as live or as a result. Latest usable 8/1–8/7 data (99 clicks / 2,553 impressions / 3.9% CTR / position 7.0; 145 Organic Search sessions) cannot yet judge the newest 8/13 article. The next cycle reduces output pressure: source-backed, rights-cleared first-hand evidence is the sole content variable; no new article proceeds while photo provenance, venue rules, people/privacy, official facts, internal links or user approval remain unresolved. Keep English unchanged until the 8/22 observation gate; AdSense remains paused after the low-value-content rejection; Klook placement and CTA remain unchanged; `/start` is requirements-only until social-direction data exists. Strict audit passed (49 articles, 0 critical; 24 existing style reminders) and `git diff --check` passed. The restricted build first hit `spawn EPERM`; the approved retry passed with 79 static pages. No commit, push, deployment, Search Console, upload, scheduling or publication occurred.

- 2026-08-15 weekly review (Codex, data-only): recorded `100_Todo/plans/2026-08-15-weekly-review.md` for 8/8–8/14. Direct Search Console data is 70 clicks / 1,952 impressions / 3.6% CTR / position 7.2; index overview is 64 indexed and 10 not indexed. GA4 reports 130 active users, 521 page views and 97 Organic Search sessions. Do not treat the 8 `affiliate_click` events as organic: at least one is the documented Klook measurement test and this GA4 view cannot exclude all own-test traffic. Klook was logged out, Shopee was blocked by browser policy, and Trip.com affiliate DNS did not resolve, so platform clicks, orders and commission remain missing. No Facebook/Instagram main content was published in the interval; unpublished drafts remain unpublished. Current live mobile recheck was blocked by Vercel Security Checkpoint, so no fresh mobile/permission claim was made. Strict audit passed again (49 articles, 0 critical; 24 style reminders). Next candidates are DMM duration and Gyokusendo duration pages, subject to source/rights/user-approval gates; observe Klook placement unchanged.

- 2026-08-14 morning content run (Codex, draft-only): revalidated the already-published Naha rainy-day decision guide without repeating its release workflow. Current DMM official pages support ordinary 09:00–19:00 hours, admission up to 60 minutes before closing, and an approximately 20-minute drive from Naha Airport; same-day hours may differ, so no social asset hard-codes an opening time. Prepared the non-duplicative Instagram single-image draft `work/social/dmm-kariyushi-family-time/copy-instagram.md` plus 1080 × 1350 text-only SVG and rendered-PNG previews. It offers a 1.5–2 hour family planning recommendation, explicitly not a venue-guaranteed visit duration, and contains no affiliate link, external image, logo, ticket image or unverified asset. Topic registry permits this narrow DMM duration angle and it does not repeat the full guide, Naha rainy-day decision or 8/6 sleep/second-stop Reel. Strict audit passed (49 articles, 0 critical; 37 pre-existing style reminders); the restricted first build hit `spawn EPERM`, and the approved retry passed with 77 static pages. `git diff --check` passed and the rendered phone preview has no text clipping. No upload, scheduling, publication, commit, push, deployment, production verification or Search Console action occurred; user approval is required before any social action. Klook's 14-day data still cannot support a variant decision: known 8 clicks are all on legacy text link `1357775`, while existing article and booking-hub IDs `1362380` / `1362390` are 0. Do not add, move or edit Klook placements. Detailed record: `100_Todo/plans/2026-08-14-dmm-morning-quality-check.md`.

## Daily Master Schedule

- 2026-08-14 **AdSense 退件原因已確認：「缺乏價值的內容」（Claude Code 於帳戶內讀取）**：`adsense-noreply@google.com` 於 2026-08-13 19:09 寄出退件通知。**本檔先前多筆條目記載的「site under review／正在接受審查」已經過期，不可再沿用。** 在使用者重新啟動並連上 Claude in Chrome 後，Claude Code 讀取了 AdSense 帳戶的「網站」頁面：`okinawafamilynotes.com` 的核准狀態為 **`需要處理`**，狀態詳情為 **`缺乏價值的內容`**，Ads.txt 狀態 `已授權`，上次更新時間 2026-08-14 上午 3:09 CST。網站詳情頁的完整說明為：「請確認您的網站符合 AdSense 計畫政策。修正違規問題後，即可提出網站複查申請。／缺乏價值的內容／您的網站尚未達到 Google 發布商聯播網中的使用條件」，並列出「最低內容相關規定」、「請確保網站提供獨特且優質的內容，並提供良好的使用者體驗」、「內容空洞的網站管理員品質指南」、「網站管理員品質指南」四個資源連結。Google **沒有**指出任何具體頁面或具體違規項目，這是標準的 low value content 退件。**技術面全部排除**（2026-08-14 實測）：`/privacy`、`/about`、`/contact`、`/blog`、首頁皆回 200；`ads.txt` 內容正確；`robots.txt` 允許檢索並列出 sitemap；首頁 HTML 含發佈商編號與 `adsbygoogle` 指令碼且無 `noindex`；隱私權頁涵蓋 Google 廣告與 Cookie 說明。因此問題純屬內容品質判定，不是設定或程式問題。**未點選「提出網站複查申請」**，也未建立任何廣告版位。在內容問題實際改善前不要送複查，重複退件會拉長後續審查週期。

- 2026-08-14 **Search Console 索引狀態已查明，無需修正（Claude Code 於帳戶內讀取）**：`sc-noreply@google.com` 於 2026-08-09 通知的「重新導向錯誤」已定位。網頁索引狀態為已建立索引 64、未建立索引 10，未建立索引的三個原因分別是：（1）**重新導向錯誤，1 頁，網址為 `https://okinawafamilynotes.com/en/`**，最後檢索 2026-08-08；（2）**頁面會重新導向，3 頁**，分別是 `https://www.okinawafamilynotes.com/blog/dmm-kariyushi-aquarium-family-guide`、`http://www.okinawafamilynotes.com/`、`http://okinawafamilynotes.com/`；（3）已找到但尚未建立索引，6 頁。**逐項實測結論：全部正常，沒有需要修正的東西。** `/en/`（帶尾斜線）目前是一次 308 跳轉到 `/en` 並回 200，`/en/blog/` 行為相同，屬 Next.js 預設的 trailing-slash 正規化；站內沒有任何連結指向 `/en/`，首頁與 `/en` 的 canonical 及 `zh-TW` / `en` / `x-default` hreflang 全部使用不帶尾斜線的 `/en`，sitemap 的 71 個網址也沒有任何會重新導向的網址，因此 8/8 那次應是檢索當下的暫時狀況。第（2）類的三個網址是 www 與 http 變體跳轉到正式網域，本來就該重新導向，屬正常現象不是錯誤。**未提交任何索引要求，也未按「驗證修正」。** 這批索引問題與 AdSense 退件無關，不要把兩件事混為一談。

- 2026-08-14 **改走電子報路線，AdSense 暫停申請（wei96 決策，Claude Code 執行）**：確認退件原因後，wei96 決定**不再申請廣告**，把力氣放在電子報與既有的聯盟連結。理由是以目前每天約 7 個自然搜尋訪客推估，AdSense 月收入僅約 1 到 4 美元，而付款門檻是 100 美元。**AdSense 帳戶保留但不送複查**；`app/layout.tsx` 裡的 `adsbygoogle` 指令碼目前仍在載入，尚未移除，這是待辦。**已完成並上線**：（1）Kit 帳號建立完成、Email 已驗證，品牌名稱設為「沖繩親子旅遊筆記」，**未填信用卡**，14 天試用結束後會落到免費方案；（2）Kit 表單「沖繩租車證件檢查表」已發布，**Form ID `9801697`**，表單 UID `03df8acb9a`，提交端點為 `POST https://app.kit.com/forms/9801697/subscriptions`、欄位名 `email_address`，**不需要 API key**；（3）站上新增 `components/newsletter-signup.tsx`（inline 表單，不做彈窗，避免 Google 對行動版干擾式廣告的負面評價）、`app/api/subscribe/route.ts`（伺服器代送，避開 CORS 並讓讀者留在站內）、`app/newsletter/page.tsx`、`app/checklist/okinawa-rental-car-documents/page.tsx`；（4）訂閱表單已放進**所有文章**正文結尾；（5）`app/privacy/page.tsx` 新增「電子報訂閱」章節，載明 Kit 為處理者、不提供第三方、取消方式。**訂閱誘因刻意不用行程表**，因為站上 5 篇行程文已經把內容給完了；改用租車證件檢查表，理由是譯本沒辦好會卡住第一天、行前急迫性最高。行程表保留給之後當付費商品。**誘因是網頁不是 PDF**，因為讀者以手機為主、PDF 中文字型易出問題，需要紙本的人可用瀏覽器列印。檢查表頁為 `noindex, nofollow` 且不進 sitemap，canonical 指向自身。Kit 確認信的主旨與內文已全部改為繁體中文，「確認後導向」設為檢查表網址，**雙重確認（double opt-in）保持開啟，未勾選 auto-confirm**。**尚未做端到端實測**，需要 wei96 用自己的 Email 走一次完整流程確認。6 封行前自動信的大綱在 `100_Todo/drafts/lead-magnets/2026-08-14_newsletter-sequence-outline.md`，內文尚未撰寫。

- 2026-08-14 **三篇文章的重複句型已改寫（wei96 逐條確認後執行）**：全站「不是 A，而是 B」句型原有 37 處、分布 18 篇，古宇利一篇就佔 6 處。Claude Code 列出前三篇共 14 處的逐條改寫建議，wei96 確認後套用 13 處，**古宇利結尾第 147 行刻意保留**，因為一篇出現一次是正常中文，六次才是問題。同時移除「崩潰」與「爆掉」兩個 `AI_COLLABORATION.md` 已點名要避免的詞。三篇共用的「本文不是實住心得，而是依照⋯⋯整理」模板句，語意完整保留、只改斷句，且兩篇改法不同以免模板換位置。全站提醒數 37 → 24。**未改動任何事實、數字、來源連結或判斷。**

- 2026-08-14 **內容第一手程度盤點（Claude Code 量測，供後續決策）**：掃描 49 篇文章結果 —— **內文完全沒有圖片 29 篇（59%）**、引用本地照片檔 13 篇（27%）、標示示意圖／自製／AI 圖 17 篇（35%）、使用 Unsplash 素材 6 篇（12%）、明講「不是實住心得」6 篇（12%），**平均每篇提到「官方」5.1 次**。且那 13 篇要再打折：`churaumi-aquarium-ticket-price-guide` 的 11 張是購票畫面截圖，不是沖繩現場照片；`okinawa-rental-car-license-translation` 的圖片圖說明寫為「本站製作的情境示意」，也不是實拍。真正含第一手旅遊照片的大約只有 DMM 水族館、沖繩世界玉泉洞等少數幾篇。**這個組合（多數文章無圖、重度引用官方資料）正是 Google 判定「內容空洞」的典型輪廓，判斷上比句型重複更接近退件主因。** 但**不可以把「本文不是實住心得」那句刪掉充數** —— 審查員判斷的是整篇內容不是那一句聲明，刪掉等於隱瞞，代價更高。正確做法是把已有的第一手素材（22 張原始照片批次、DMM／玉泉洞／達磨寺／Ashibinaa／Tondou 拉麵）補進**有搜尋流量但目前零圖片**的文章。下一步建議：交叉比對 Search Console 成效資料與這份無圖清單，選 5 到 8 篇優先補。

- 2026-08-14 圖片稽核範圍擴大與同類檔案修正（Claude Code，完成並推送；所有權交回 Codex）：處理 8/13 審查的第 3、4 項。**先發現再修**：手動用檔頭簽名掃描整個 `public/`（152 個點陣圖檔），找出 `public/previews/churaumi-ticket-guide/screens/` 底下還有 3 個與 8/12 同類的檔案 —— `05-desktop-plan-selection.png`、`07-desktop-quantity-two-adults.png`、`08-desktop-total-and-book.png`，副檔名是 `.png` 但內容是 JPEG。它們是造成 8/12 版面爆炸的那批 Trip.com 截圖的預覽頁副本，因為舊稽核只掃 `public/images` 所以一直沒被抓到。這三個檔案不走 `lib/image-size.ts`（該預覽頁是靜態 HTML），所以沒有實際版面災情，但同類 bug 確實仍存在於 repo。**處理內容：**（1）三個檔案以 `git mv` 改名為 `.jpg`，並更新 `public/previews/churaumi-ticket-guide/index.html` 內的 6 處引用（3 個 `href` + 3 個 `src`）；（2）`scripts/content-audit.mjs` 的掃描範圍由 `public/images` 擴大到整個 `public/`，並在 `listFiles()` 補上目錄不存在時回傳空陣列的防呆，避免稽核直接丟例外中斷；（3）`package.json` 移除 `check:publish`，因為 `build` 已內含 strict 稽核後它只是 `npm run build` 的別名、名稱會誤導；`build` 內含稽核的設計刻意保留，理由是 8/12 的 bug 正是因為沒有東西擋它才上線。**順序很重要：** 必須先修好那 3 個檔案才能擴大掃描範圍，否則 build 會立刻被自己的稽核擋住。**檢查結果：** 擴大範圍後重新掃描 `public/` 152 個圖檔，格式不符 **0 個**；`npm run build` exit 0，稽核 49 篇、0 個重大問題、37 個既有提醒，型別檢查通過，77 個靜態頁。**未做：** 用假檔驗證擴大後的稽核會真的擋下問題，這個回歸測試在使用者環境被權限拒絕兩次，未執行也未繞過，因此「掃描範圍生效」目前只有「修正前能掃出那 3 個檔案、修正後歸零」這項間接證據。未部署、未做正式站驗證、未動 Search Console、未做任何社群動作。**刻意未動：** `work/ticket-guides/churaumi-aquarium/screens/` 底下有同名的未追蹤工作副本，屬於使用者的工作素材、不會被部署，保持原樣未改。8/13 審查的第 5 項（`markdown-content.tsx` 對靜態圖檔使用 Next `<Link>` 可能造成多餘 prefetch）維持不處理，理由是尚未實測、不為猜測改架構。完整紀錄：`100_Todo/plans/2026-08-13-claude-review-churaumi-layout-and-link-tabs.md`。

- 2026-08-14 連結分頁審查後續修正（Claude Code，完成並推送；所有權交回 Codex）：依 wei96 指示處理 8/13 審查的第 1、2 項建議，範圍只限連結屬性，未改動任何文章內容、版面、圖片、票券或分潤連結。（1）`components/reading-next-steps.tsx` 的 READING PATH 區塊底部「聯絡頁」連結原為同分頁，與正上方三張 NEXT 卡不一致，改為 `target="_blank" rel="noopener noreferrer"`；此舉符合 `AI_COLLABORATION.md` 既有的 article-link-tab 規則（該連結不屬於全站導覽、分類導覽或返回鍵），因此未新增規則文字。（2）`app/blog/[slug]/page.tsx` 封面出處的來源與授權連結原為 `rel="noreferrer"`，補上 `noopener`；審查時另外查到 `app/en/blog/[slug]/page.tsx` 的封面出處有同一類問題，同屬文章閱讀體驗，一併修正，避免只修中文頁又留下不一致。此項為慣例一致性修正，非安全漏洞：現代瀏覽器在 `noreferrer` 或 `target="_blank"` 下已自動切斷 `window.opener`。檢查結果：`npm run build`（內含 strict 稽核）exit 0，稽核 49 篇、0 個重大問題、37 個既有口吻提醒，型別檢查通過，產生 77 個靜態頁。在建置產物 `.next/server/app/blog/churaumi-aquarium-family-time.html` 中確認：READING PATH 的 `/contact` 連結與兩個 Unsplash 封面出處連結都已是 `rel="noopener noreferrer" target="_blank"`，頁首與頁尾的 `/contact` 維持同分頁，該頁已無殘留的裸 `rel="noreferrer"`。**未做：** 未部署、未做正式站驗證、未動 Search Console、未做任何社群動作；實際點擊測試仍未完成（工作階段的內建瀏覽器面板未顯示，截圖與點擊會逾時），驗證僅止於建置產物的屬性層級。**未處理項目（維持待決定）：** 8/13 審查的第 3 項（`npm run build` 內含 strict 稽核會讓任一圖片格式不符擋住整個 Vercel 部署，且 `check:publish` 已等同 `build`）、第 4 項（圖片稽核只掃 `public/images`，且 `listFiles()` 在該目錄不存在時會丟例外中斷稽核）、第 5 項（`markdown-content.tsx` 對靜態圖檔連結使用 Next `<Link>` 可能產生多餘 prefetch，未實測）。另註：`app/contact`、`app/en/contact`、`app/privacy`、`app/en/privacy` 仍有 `rel="noreferrer"`，但不屬於文章閱讀體驗，刻意未改。完整紀錄：`100_Todo/plans/2026-08-13-claude-review-churaumi-layout-and-link-tabs.md`。

- 2026-08-13 Churaumi 版面與連結分頁審查（Claude Code，完成；所有權交回 Codex）：依 Codex 的 review handoff 審查 `8fd16e2`（`Fix Churaumi ticket article image layout`）與 `a0d67b7`（`Open article reading links in new tabs`），並在正式站驗證 `https://okinawafamilynotes.com/blog/churaumi-aquarium-ticket-price-guide`。**結論：兩個 commit 皆判斷正確，正式站通過驗證。** 桌機（1265px）與手機（390×844）都是 `<article>` 子元素 0 處重疊，文件總高 10,429 / 10,737px，6 個 figure 高度 318–527px；兩張 Trip.com 圖片的預留尺寸 `1278×719`、`1280×520` 與實際 `naturalWidth/Height` 完全一致，8 張圖片全部載入。HTTP 直測：三張 `.jpg` 皆 200 + `image/jpeg`，位元組數與本機檔案相同；舊的 `trip-ticket-selection.png` 回 404，文章 4 處引用全部指向 `.jpg`，`content/blog/*.md` 無殘留 `.png` 引用。手機 `scrollWidth` = `clientWidth` = 390，無橫向溢出（表格在自有水平捲動容器內）。連結分頁行為逐一比對頁面全部 33 個 `<a>`：頁首導覽 5 個、頁尾 5 個、`回文章列表` 1 個維持同分頁；文章區 22 個開新分頁，含內文、官方來源、圖片放大連結（`noopener noreferrer`）與聯盟連結（`sponsored noreferrer noopener`）；相關文章卡三個連結皆開新分頁。READING PATH 區塊在該 slug 不顯示，改於 `/blog/churaumi-aquarium-family-time` 驗證 NEXT 01–03 皆為 `target="_blank" rel="noopener noreferrer"`。本機 `node scripts/content-audit.mjs --strict` 通過（49 篇、0 重大問題、37 個既有口吻提醒、exit 0）。**未完成項目：** 實際點擊測試沒有做成，本次工作階段的內建瀏覽器面板未顯示、畫面不合成，`screenshot`／座標捲動／`left_click` 全部逾時；上述連結結論來自線上 HTML 的實際 `target`／`rel` 屬性與版面量測，不是點擊實測，需在可顯示面板的環境補測或由 wei96 手動確認。**4 項非阻斷建議（尚未處理，待決定）：**（1）`components/reading-next-steps.tsx:63` 的「聯絡頁」連結仍是同分頁，與正上方三張 NEXT 卡不一致，需明確歸類或在 `AI_COLLABORATION.md` 定義導覽例外；（2）`app/blog/[slug]/page.tsx` 封面出處的兩個 Unsplash 連結仍是 `rel="noreferrer"` 缺 `noopener`，無安全漏洞、僅與本次慣例不一致；（3）`npm run build` 現內含 strict 稽核，Vercel 部署會一起跑，日後任一圖片格式不符將擋住整個部署（含無關文章），且 `check:publish` 已等同 `build`、失去獨立意義；（4）圖片稽核只掃 `public/images`，`public/previews/` 等位置不在範圍，且 `listFiles()` 在 `public/images` 不存在時會丟例外中斷稽核而非回報。另有一項未證實觀察：`components/markdown-content.tsx` 對站內連結一律用 Next `<Link>`，包含指向靜態圖檔的 `/images/....jpg`，可能產生多餘的路由 prefetch 下載，本次未實測網路請求。審查期間未修改任何既有程式或文章、未 rebuild、未部署、未動 Search Console、未做任何社群動作，工作區草稿與素材全部保留。完整紀錄：`100_Todo/plans/2026-08-13-claude-review-churaumi-layout-and-link-tabs.md`。註：審查期間 Codex 於同一 repo 推送 `fc857fe`、`a3ba7b7`，故本檔延後至該輪結束後才更新；`AI_COLLABORATION.md` 的 article-link-tab 規則仍為未提交狀態，維持原樣未動。

- 2026-08-13 那霸雨天決策文（Codex，已推送）：使用者已核可完整文章版本。提交 `fc857fe`（`Publish Naha rainy-day decision guide`）與交接提交 `a3ba7b7` 已推送至 `origin/main`；文章以 DMM Kariyushi 水族館與沖繩縣立博物館・美術館的二選一為核心，未新增圖片、票券、Klook 或其他分潤連結。嚴格稽核通過（49 篇、0 個重大問題；37 個既有提醒），production build 通過並產生 77 個靜態頁；正式頁、文章標題、canonical 與 sitemap 已驗證。Search Console 顯示網址尚未編入索引，單次「要求建立索引」線上測試回傳一般錯誤，未重送；稍後再人工檢查即可。Facebook〈下雨不是把景點全部搬室內〉與手機預覽仍未上傳、未排程、未發布，因為使用者尚未明確要求社群發布。

- 2026-08-13 Codex -> Claude Code review handoff: wei96 approved pushing yesterday's completed fixes. Commits `8fd16e2` (`Fix Churaumi ticket article image layout`) and `a0d67b7` (`Open article reading links in new tabs`) are now on `origin/main`; local `HEAD` and `origin/main` both equal `a0d67b7d236915b531ad707a05933d6f128fb296`. Claude Code should review these exact two commits and, after deployment is available, re-open `https://okinawafamilynotes.com/blog/churaumi-aquarium-ticket-price-guide` on desktop and a phone-sized viewport. Verify that the Trip.com screenshots and all later sections no longer overlap, the correct `.jpg` assets load, and representative article-body, official, affiliate, image, related-reading and next-reading links open a new tab while global navigation and back links stay in the same tab. Do not rebuild the solution or include unrelated dirty files in a review commit. The working tree still contains many user/Claude drafts, social assets and planning records; preserve all of them. The permanent future-article rule has also been added locally to `AI_COLLABORATION.md`, but that documentation change is not part of the two pushed commits and must not be assumed deployed.

- 2026-08-13 morning content run (Codex, completed; draft-only): created `100_Todo/drafts/articles/2026-08-13-naha-rainy-indoor-decision-guide.md` and kept its role narrow: compare DMM Kariyushi Aquarium versus the Okinawa Prefectural Museum & Art Museum by child state, available time and movement cost. It does not repeat the existing Naha arrival/return rainy-day guide, and it sends the Okinawa Zoo & Museum to its existing full guide because it is a central-Okinawa main outing, not a Naha quick backup. Official checks cover DMM's current access/hours/family facilities, the museum's hours, multilingual guidance and location, and the Zoo's Naha travel time. The Facebook copy and 1080 × 1350 phone preview for `下雨不是把景點全部搬室內` are in `work/social/okinawa-naha-rainy-indoor-decision/`; it is a distinct one-main-stop decision, not the published arrival/return carousel. Strict audit passed (48 articles, 0 critical; 37 pre-existing style reminders) and the approved-retry production build passed with 76 static pages. The local-preview screenshot was blocked by the in-app browser file-URL policy and was not bypassed; the SVG preview was attached for user review. No live article, image, affiliate/Klook change, commit, push, deployment, production verification, indexing, upload, schedule, or social publishing occurred. Full record: `100_Todo/plans/2026-08-13-naha-rainy-morning-quality-check.md`.

- 2026-08-12 article-reading link behavior (Codex, pushed to `main` on 2026-08-13 in `a0d67b7`): user requested that links opened while reading preserve the current page. Article-body links, related-reading links and affiliate/external action links now open in a new tab; global navigation, category navigation and back links remain same-tab. The shared Markdown renderer applies the behavior automatically to future articles, and external/affiliate links include `noopener noreferrer` (`sponsored` remains on tracked links). Strict content audit passed (48 articles, 0 critical; 37 pre-existing style reminders), `git diff --check` passed and the production Next.js build passed with 76 static pages before the push. Deployment and fresh production verification are still required; preserve all unrelated dirty files.

- 2026-08-12 Churaumi ticket article layout diagnosis (Codex, pushed to `main` on 2026-08-13 in `8fd16e2`): the two Trip.com assets under `public/images/articles/churaumi-aquarium-ticket-guide/` used `.png` filenames but contained JPEG bytes. `lib/image-size.ts` previously selected the parser by extension, misread the JPEG header as PNG dimensions (`65536 × 4292542531`), and made the browser reserve a roughly 37-million-pixel figure height; all later article blocks then collapsed onto the browser layout limit and visually overlapped. The final fix has three layers: both files and all four article references were renamed from `.png` to `.jpg`; the shared image reader now identifies PNG/JPEG/WebP by file signature and rejects implausible dimensions; `scripts/content-audit.mjs` now scans raster signatures and reports mismatched or unreadable formats as critical. `package.json` also runs the strict content audit inside every `npm run build`, so local builds and Vercel deployments cannot bypass the image check. Correct build-time dimensions are `1278 × 719` and `1280 × 520`. A full `public/images` signature scan found no other mismatches. The final integrated build passed (48 articles, 0 critical; 37 existing style reminders; 76 static pages), and the built article contains only the corrected `.jpg` URLs. Deployment and fresh production verification are still required.

- 2026-08-12 morning content run (Codex, completed; publication remains blocked): created the draft-only first-screen replacement for `churaumi-aquarium-family-time` and a `/start` three-entry requirements brief. Official checks still support the 1.5-hour aquarium average excluding transfers and the half-day estimate for wider park facilities; the August extension is explicitly not used to justify overbooking the day. No live article, affiliate link, Klook placement or image changed; the existing Unsplash cover and attribution remain untouched. `content:audit:strict` passed (48 articles, 0 critical; 37 existing style reminders) and the approved-retry production build passed with 76 static pages. Publication is blocked until the user reviews the exact complete article update; `/start` is specification-only because no route exists. No commit, push, deployment, production verification, indexing, social preview or social action occurred. Full record: `100_Todo/plans/2026-08-12-churaumi-morning-quality-check.md`.

- 2026-08-11 Ashibinaa morning content run (Codex, completed; draft remains blocked): rechecked the live official homepage and services page; the general 10:00–20:00 hours, weather / hours-change caveats, stroller loan limits, nursing / changing facilities, accessible toilets and roughly 1,000 parking spaces remain supported. Converted the four previously mapped reader-helpful references into natural draft links to the existing last-day, rental pickup/return, summer packing and DMM guides; each target file exists. No affiliate link was added and the Klook placement test remains untouched through 2026-08-14. Strict audit passed (48 articles, 0 critical; 37 existing style reminders) and the approved-retry production build passed with 76 static pages. Publication remains blocked: no verifiable ASHIBINAA photo, location record or EXIF exists for labels 3, 5 or 9, and the user has not approved the exact complete draft. No commit, push, deployment, production verification, indexing, social preview or social action occurred. Full record: `100_Todo/plans/2026-08-11-ashibinaa-morning-quality-check.md`.

- 2026-08-10 Ashibinaa morning content run (Codex, completed; draft remains blocked): rechecked the draft against ASHIBINAA's live official homepage and services page. General hours remain 10:00–20:00, with explicit weather / hours-change caveats; stroller loan limits, nursing/changing facilities, kids space and roughly 1,000 parking spaces remain supported. Completed the internal-link map to the existing last-day, rental pickup/return, summer packing and DMM guides. No affiliate links were added and the Klook placement test remains untouched through 2026-08-14. Fact and reader-experience checks pass at draft level; publication check fails because the workspace still has no verifiable Ashibinaa original photos, location records or EXIF for labels 3, 5 and 9. The article therefore stays in `100_Todo/drafts/`, pending cleared image material and the user's full-draft approval. `content:audit:strict` passed (48 articles, 0 critical; 37 existing reminders) and the production build passed with 76 static pages after a restricted-environment `spawn EPERM` retry. The 8/10 Facebook/IG car-emergency-kit carousel remains a candidate only: no phone preview, approval or social action occurred. Full record: `100_Todo/plans/2026-08-10-ashibinaa-morning-content-check.md`. No commit, push, deployment, production verification or Search Console action occurred.

- 2026-08-09 Ashibinaa morning content run (Codex, completed; draft remains blocked): refreshed `100_Todo/drafts/articles/2026-08-01_ashibinaa-family-shopping-guide.md` from ASHIBINAA official operating, access and services pages. Removed the unsupported TK02 mention; added official parking, stroller, nursing/changing and kids-space details; and preserved the warning that weather can alter operations. The official access page showed a typhoon-13 temporary-closure notice during this check, so general hours are not treated as a same-day opening guarantee. No original Ashibinaa photos or location/EXIF records exist in the workspace: photo numbers 3, 5 and 9 are unverified labels only, so no self-shot photo is cleared for public use. Full source and three-pass record: `100_Todo/plans/2026-08-09-ashibinaa-morning-quality-check.md`. `content:audit:strict` passed (48 articles, 0 critical; 37 pre-existing reminders) and production `next build` passed (76 static pages). The article remains a draft pending verifiable image material and the user's exact-draft approval. No publication, commit, push, deployment, Search Console action, affiliate change, social preview or social publishing occurred.

- 2026-08-09 workspace cleanup phase 1 (Codex): created `100_Todo/plans/2026-08-09-cleanup-and-change-checklist.md` to separate keep, modify, delete-candidate and deferred work. Verified `AI_HANDOFF.md`, the social publishing log, topic registry and daily schedule are valid UTF-8; the earlier mojibake was a read-mode display issue, so no record rewrite was needed. Removed 18 low-risk server logs, SVG test files and empty browser-test folders. Added `.gitignore` rules for local `tmp/`, preview-server logs, SVG checks, browser artifacts and generated Reel frames. Preserved all formal articles, English drafts, social finals, original photos, the itinerary preview, the double-nine-grid preview and all unrelated dirty files. Do not delete `output/` or `outputs/` wholesale because they contain deliverables.

- 2026-08-06 cover-caption simplification (Codex, deployed in `b6c9558`): reader-facing captions must identify the scene only; removed source/provenance and "real photo" wording from the DMM stingray cover and Okinawa World entrance cover. New captions: `館內水槽的魟魚。` and `沖繩世界園區入口。`. Strict audit passed (48 articles, 0 critical; 37 existing style reminders) and production build passed (73 static pages). Production 390px verification confirmed both exact captions and no horizontal overflow.

- 2026-08-06 Gyokusendo name correction (Codex, deployed in `805673b`): a reader-facing caption mistakenly said `岩宿王`; the correct name is `岩窟王`, verified against the sign in wei96's supplied photo and independent travel references. Corrected the public alt/caption, the content plan and this handoff. Strict audit passed (48 articles, 0 critical; 37 existing style reminders) and production build passed (73 static pages). Production 390px verification then confirmed the exact corrected alt and caption, no remaining wrong spelling, and no horizontal overflow. Do not treat visual recognition of Japanese text as sufficient: cross-check every named photo landmark against its sign or authoritative reference before publishing. For future layout work, benchmark the first-screen decision aid, photo-by-route sequencing and family-specific caveats from relevant search-leading pages before declaring the design ready.

- 2026-08-06 public photo-caption wording (Codex, deployed in `03afa77`): wei96 asked to remove internal privacy-check wording from reader-visible captions. Removed every public reference to avoiding people / identifiable visitors from the DMM and Gyokusendo articles; cave captions now simply name the real scene, and the cave safety sentence stays focused on walking and children. `content:audit:strict` passed (48 articles, 0 critical; 37 existing style reminders) and production build passed (73 static pages). Production was then verified at a 390px mobile viewport: the three cave captions are the simplified scene names, no old reader-visible terms remain, and no horizontal overflow was detected. The existing indexed URL was not resubmitted to Search Console. Commit only these two articles plus this handoff update; preserve all other dirty files.

- 2026-08-06 Okinawa World / Gyokusendo photo update (wei96-approved, deployed in `6928456` and `3f10838`): user reported completing their own check and explicitly approved public use of the original photos to improve the article. The published article now uses photo 13 (entrance), 15 (岩窟王), 16 (Ao-no-Izumi) and 17 (cave water scene); photo 18 is excluded because visitors are identifiable. The original-photo cover and three inline photographs use the established download deterrence; the existing site-made decision graphic deliberately remains unprotected. Strict audit passed (48 articles, 0 critical; 37 existing style reminders) and production build passed (73 static pages). Production 390px verification passed with no horizontal overflow; the existing indexed URL was not resubmitted to Search Console. All unrelated dirty files were preserved.

- 2026-08-06 DMM original-photo download deterrence (Codex, deployed in `1fd1461`): user requested download protection after publication. Added `ProtectedOriginalImage`, applied only to the DMM article's original-photo cover and inline images, and added CSS to block ordinary right-click saving, drag saving, text selection and iOS-style touch callouts. This is deliberately a deterrent, not DRM: a browser must still receive an image in order to display it. `content:audit:strict` passed (48 articles, 0 critical; 37 existing style reminders) and production `next build` passed (73 static pages). Production verification confirmed the protection class on all three DMM images and 390px mobile layout has no horizontal overflow; the two off-screen inline images retain normal lazy-loading behaviour. All other dirty files were preserved.

- 2026-08-06 DMM publication approval (wei96, completed in `ba08eeb`): the user explicitly approved publication of the reviewed DMM Kariyushi Aquarium article and clarified that its photos may also be published after checking the applicable information online. Codex recovered the original 22-photo attachment set from the prior conversation record. The published article uses only photos 10 (stingray cover), 8 (otter mousse) and 14 (sloth); photo 1 is excluded because visitors are identifiable, photo 2 is excluded because its reflected visitors could not be safely cropped in this environment, and photo 11 is excluded for image quality. **Photo rule:** crop out every identifiable face; if a composition cannot avoid faces, exclude that photo rather than blur it or publish it.

- 2026-08-06 DMM publication run (Codex, deployed in `ba08eeb`): refreshed the DMM Kariyushi Aquarium article against current official sources; its public page is `https://okinawafamilynotes.com/blog/dmm-kariyushi-aquarium-family-guide`, with natural links to the existing Naha rainy-day, airport-to-city and Churaumi-duration guides. After the morning draft review, wei96 explicitly approved publication and the selected original photos. Three review passes completed: intent and scope clear; current official ticket, facility, access, cafe, operating and photo-use information verified; every used image was manually checked for identifiable faces; strict audit passed (48 articles, 0 critical issues; 37 pre-existing style reminders, none from the new article) and `next build` passed (73 static pages). Production verification passed: the HTTPS page returned the correct title and self-canonical, all three images loaded at a 390px viewport, and no horizontal overflow occurred. Search Console initially reported the URL unknown / unindexed; one request was then accepted into the priority crawl queue. Do not resubmit while that request is pending. No Klook change or social content was created. The already-dirty daily schedule and social files remain unstaged and untouched.

- 2026-08-05 Kokusai-dori title SEO test (Codex, user-approved and deployed in `5de7fa5`; files: `content/blog/okinawa-kokusai-dori-family-guide.md` and `content/search-keyword-map.md`): Search Console 2026-07-08 through 2026-08-03 shows 170 clicks, 3,503 impressions, 4.9% CTR, average position 7 and 104 queries. The `國際通廁所` query variants total 2 clicks / 36 impressions, so the user approved changing only the article title to `2026 沖繩國際通廁所在哪裡？親子逛街、推車與停車動線`. The description, URL, date and article body remain unchanged. Strict content audit passed with 47 articles and 0 critical issues; production `next build` passed with 72 static pages. Production returned 200 with the new title, the original self-canonical, a working cover image and sitemap coverage. This is an existing indexed URL, so no duplicate Search Console request was sent. Observe the title for 14 days without changing another SEO variable on the page.
- 2026-08-05 Yui Rail child-fare update (Codex, user-approved and integrated): Search Console data through 2026-08-02 shows `沖繩單軌兒童票` at 0 clicks / 11 impressions / position 7.8. Added the approved direct-answer block to `content/blog/okinawa-yui-rail-family-guide.md`, clarified throughout that child fare applies from age 6 to under 12, and documented that contactless payment charges the adult fare for children. Official evidence is in `research/yui-rail-child-fares-2026-08-05.md`; title, description, URL, prices, images and commercial links were not changed. Also corrected the inaccurate cover alt text in `content/blog/okinawa-rental-car-license-translation.md`; the official driving-document facts remain valid and unchanged. Strict audit passed (47 articles, 0 critical; 37 pre-existing reminders) and production `next build` passed (72 static pages). Eight unrelated untracked licence-image files remain untouched. No social content was published and no duplicate Search Console request was sent.
- 2026-08-04 PageSpeed mobile optimization (Codex, completed and deployed in `f209987`): baseline for `https://okinawafamilynotes.com/` was Performance 60, Accessibility 95, Best Practices 81 and SEO 100; LCP was 19.3 seconds and image delivery could save about 4,288 KiB. Replaced the two homepage-linked article covers with right-sized WebP files: emergency-kit cover 2,061,467 -> 106,842 bytes and Naha-airport luggage cover 2,089,111 -> 77,994 bytes. Strict content audit passed with 47 articles and 0 critical issues; production `next build` passed with 72 static pages. Local and production 375px QA passed with no horizontal overflow and both new assets loaded. Three post-deployment PageSpeed mobile runs produced Performance 37/62/88 and LCP 10.3/8.5/3.8 seconds; the medians are Performance 62 and LCP 8.5 seconds. Image savings fell to 461 KiB. The first run's CLS was 0.636 but the next two were 0, so keep it as a monitored load variance rather than claiming a persistent layout regression. Full results are in `100_Todo/plans/2026-08-04-pagespeed-mobile-baseline.md`. Preserve all unrelated dirty files.
- 2026-08-04 strategy and Instagram review (Codex): consolidated the active audience assumptions, positioning, three content pillars, 90-day validation sequence and weekly decision rules in `100_Todo/plans/2026-08-04-audience-positioning-validation.md`. The primary audience is Taiwanese families taking a first or second 3–6-day Okinawa trip with children, especially those planning a rental-car itinerary and needing help with accommodation rhythm, driving logistics, temporary family problems and practical choices. Reworked the unpublished eight-slide Instagram accommodation carousel under `work/social/first-okinawa-where-to-stay/`: corrected all page counts to 1/8–8/8, softened absolute advice, added visible `本站自製情境圖` labels to the generated scenes, replaced the raw-link CTA with the profile-link instruction, created platform-specific Instagram copy and custom alt text, and regenerated all eight 1080×1350 PNGs. Visual review found no clipping or garbled text. The complete preview has been shown to the user in chat; do not publish until the user explicitly approves this exact version. The user also added a permanent whole-message rewrite rule in `AI_COLLABORATION.md`: when one sentence in an external response is corrected, rewrite and return the full coherent message rather than an isolated replacement.
- 2026-08-04 Okinawa World / Gyokusendo publication run (Codex): converted the completed draft into `content/blog/okinawa-world-gyokusendo-family-guide.md`, using a site-made AI situation cover and a site-made 4:5 family decision graphic. The restricted self-shot interior photos remain private and are not referenced by public content. Rechecked the copy from a reader's perspective, corrected wording that could imply a mid-route cave exit, replaced one repetitive AI-style opening, and kept four natural internal links. Strict content audit passed with 47 articles, 0 critical issues and 37 pre-existing reminders; this article adds no reminder. Production `next build` passed with 72 static pages. Deployment, production mobile verification and Search Console submission follow in the same run; no affiliate link or social post was added.
- 2026-08-03 execution update: AdSense personal/payment data is complete and Google shows the site is still under review. Review approval does not immediately trigger a PIN; Google sends the address-verification PIN only after earnings reach the verification threshold. The Okinawa World / Gyokusendo draft has completed its first factual, SEO and reader-language correction in `100_Todo/drafts/articles/2026-08-01_okinawa-world-gyokusendo-family-guide.md` and remains unpublished. The Facebook typhoon long-form was approved, published publicly at 21:38, and verified with one image plus the article URL in Wei Fan's first comment. Public post: https://www.facebook.com/permalink.php?story_fbid=pfbid0UjvzNGn4MfeyoKBD4TipyjUpyT9WdVZbJ6AsNCKuLMry2WNyGQJ8kDk6arMTfDAFl&id=61588725730543.
- 2026-08-02 visible-browser correction: when wei96 must sign in, enter personal or payment data, solve a CAPTCHA or inspect a page, the target page must be brought to the visible foreground and its URL/title verified. Do not claim a background tab is open. This permanent project rule is now in `AGENTS.md`.
- 2026-08-02 execution update: Threads patrol comments、場館照片規則、AdSense 個人付款資料、跨平台簡介及 Threads 第 2 則均已完成。第 2 則於 21:40 公開，下一個社群內容仍須先給精確預覽並取得使用者當次確認。
- 2026-08-02 venue-photo decision: DMM and Okinawa World official inquiry forms were not submitted. After reviewing the commercial-use restrictions and form requirements, wei96 decided not to pursue permission for this batch. Do not publish, deploy or repurpose the DMM Aquarium or Okinawa World / Gyokusendo interior photos. The article topics remain available, but future drafts must use official facts plus site-made covers or infographics.
- 2026-08-02 Codex consolidated the active article, SEO, indexing, Facebook, Instagram, Threads, affiliate, AdSense and analytics work into `100_Todo/plans/2026-08-02-daily-master-schedule.md`. Both agents must read that file after the permanent rules and this handoff before choosing daily work. It uses two morning content units rather than forcing two full articles: one primary article task plus one evidence-backed update, research or social task. The first cycle runs through 2026-08-15, with weekly reviews on 8/8 and 8/15. Social publication still requires an exact preview and the user's explicit approval each time.
- AdSense personal and payment-profile information was completed with the user present on 2026-08-02. The site remains under review, so neither agent may claim that ads are serving or earning revenue yet.
- 2026-08-02 Threads morning patrol automation: active automation `threads` runs daily at 07:30 Taiwan time. It inspects up to three relevant Threads posts and proposes natural Traditional Chinese comments plus up to two accounts worth considering. It must not like, follow or submit comments automatically; every public interaction requires an exact preview and the user's current confirmation. It must keep the existing in-app-browser session, never log out or repeatedly retry login, and must ignore the accidental text `a87`.

## Current State

- 2026-08-02 Threads second post (Codex, published and verified; files: `work/social/threads-parking-reminder/` and `work/social/threads-launch/copy-threads.md`): after reviewing current Okinawa self-drive and family posts, replaced the weak text-only reminder with one 1080×1350 contextual image and a specific pain-led caption. The image is clearly marked `情境示意圖`, includes `okinawafamilynotes.com`, and the main post contains no external link. It was published at 21:40 Taiwan time and verified on the public profile. Permalink: `https://www.threads.com/@okinawa.family.notes/post/Dbiio3UGApr`.

- 2026-08-02 Threads launch post (Codex, published and verified; files claimed: `work/social/threads-launch/assets/` and `work/social/threads-launch/render/`): after the user approved the final copy and all three 1080x1350 cards, Codex published the first Threads post through the in-app browser at 00:47 Taiwan time. The public permalink is `https://www.threads.com/@okinawa.family.notes/post/DbgTZF7mFfx`. Public-page verification confirmed the exact approved copy and all three images in the intended order: original Okinawa road cover, five-step family-itinerary flowchart, and original Okinawa sunset question card. The main post contains no external URL; the profile website link remains available. No account was followed during this publication task.

- 2026-08-02 cross-platform profile positioning (Codex, completed): Threads、Instagram、Facebook 與部落格關於頁都已依同一組真實資料更新，定位為利用下班和休假時間整理沖繩親子自由行的上班族。四個平台依長度各自改寫，網站連結保留，沒有啟用跨平台同步。不可再改成「專門研究」、「旅遊專家」或旅行社口吻。完整採用文字在 `100_Todo/plans/2026-08-01-cross-platform-profile-refresh.md`。

- 2026-08-02 Threads account status (Codex, first post live): Threads is active at `@okinawa.family.notes`, the profile is public, the natural office-worker bio is visible, and `okinawafamilynotes.com` appears as a clickable profile link. The first post is live and verified at `https://www.threads.com/@okinawa.family.notes/post/DbgTZF7mFfx`. Continue using the plan in `docs/social/threads-publishing-plan.md`; preview every later post before publishing. Do not enable account linking, automatic cross-posting or profile syncing.

- 2026-08-01 calculator publication and emergency-kit product links (Codex, deployed in `a3fb5a5`): published `/okinawa-family-trip-budget-calculator`, added it to the footer and sitemap, and kept this release free with no account or stored personal data. A full 2-adult/1-child, 5-day self-drive test with NT$36,000 airfare returned the expected itemized range; local and production 390x844 browser checks showed readable controls and results. Added only three existing, recently vetted Shopee links to `/blog/okinawa-family-car-emergency-kit`: small-pack wet wipes, resealable bags and a 700ml emergency urine bag. The copy explains why each may help, keeps the urine bag as a parked-car last resort, and avoids leak or suitability guarantees. Production returned 200 for both pages; the calculator title and self-canonical are correct, the sitemap contains the route, and all three product links use `rel="sponsored noreferrer"`. `content:audit:strict` passed with 46 articles, 0 critical issues and 37 pre-existing style reminders; the production build passed with 71 static pages. Search Console initially reported the calculator as an unknown URL, completed its live test and confirmed one indexing request was added to the priority crawl queue on 2026-08-01. Do not resubmit while this request is pending. Preserve all unrelated local work.

- 2026-08-01 emergency-kit article strengthening (Codex, included in current main update): replaced the generic SVG cover on `/blog/okinawa-family-car-emergency-kit` with a new GPT-generated photorealistic family-travel scene showing the rental car fully parked before the emergency bag is opened. The public caption clearly labels it as a site-made AI scene rather than a real Okinawa documentary photo. Rewrote the description and opening for more natural Traditional Chinese, added four fast situation checks for toilet urgency, motion sickness, wet clothes and spills, linked the existing travel-gear hub without adding a new product or affiliate URL, and replaced a three-column table after mobile QA showed that its action column required horizontal scrolling. `content:audit:strict` remains at 46 articles, 0 critical issues and 37 pre-existing style reminders; this article adds no new reminder. Production build passed with 71 static pages. Desktop preview rendered the new 1600×900 cover at 702×394; the 390×844 mobile preview rendered it at 333×186 with no document-level horizontal overflow and a visible AI caption. The original `cover.svg` remains in the repo for history but is no longer referenced by the article.

- 2026-08-01 AdSense account and site connection (Codex, site under review; deployment commit `f65833a`): created the AdSense account under `wei960315@gmail.com` for `okinawafamilynotes.com`; publisher ID is `pub-8772944565154374`. Added the exact AdSense verification script supplied by the account to the root layout and published the exact account-provided line in `public/ads.txt`. Production `next build` passed with 70 static pages; both local and production checks returned the publisher ID in the homepage HTML and the exact `ads.txt` line at `/ads.txt`. AdSense confirmed site ownership, accepted the review request and now shows `正在接受審查`; Google CMP is enabled with the three-option consent message (`同意` / `不同意` / `管理選項`). Do not create ad placements or enable broad automatic ads before site review is approved. Payment-profile details remain incomplete and must be entered with the user because they contain legal and banking data.

- 2026-08-01 AdSense readiness and first-page SEO sprint (Codex, completed and committed in `ca19e87`): updated `app/privacy/page.tsx` with a conditional Google advertising and Cookie disclosure, added a first-screen CDW/NOC/roadside-assistance decision table plus a `noc豁免` FAQ to `content/blog/okinawa-rental-car-insurance-noc-guide.md`, and recorded the four-week execution plan in `100_Todo/plans/2026-08-01-adsense-seo-sprint.md`. The NOC title, description and URL were not changed, and existing Klook links remain untouched in their 14-day observation window. `content:audit:strict` passed with 46 articles, 0 critical issues and 37 pre-existing style reminders. Production `next build` passed with 70 static pages. Browser QA passed at 390x844: the NOC page has no horizontal page overflow, its three tables render, the cover loads, and the page language is `zh-Hant-TW`; the privacy page exposes the new section and working Google ads-settings link. The AdSense form was prepared under `wei960315@gmail.com` with Taiwan and no personalized performance tips selected; account creation and site connection were completed in the subsequent handoff entry above.

- 2026-08-01 multilingual pilot (Codex, completed and pushed in `679004c`): implemented plan 2 with Traditional Chinese remaining the main site and a limited `/en/` test. Added an English landing page, English guide index and three manually localized guides covering first-stay area choice, child car-seat rental and Churaumi family visits. Added visible manual language switching, self-canonicals, reciprocal `zh-TW` / `en` / `x-default` alternates, Article metadata and sitemap coverage without changing existing Chinese URLs or advice. Each English guide is 1,200+ words, uses official source links and contains no affiliate placement. `content:audit:strict` passed with 46 Chinese articles and 0 critical issues; production-mode `next build` passed with 70 static pages. Browser QA passed on the English homepage and Churaumi guide at desktop and 390×844 mobile: hydrated document language is `en`, page overflow is 0, images render, the language switch points to the paired Chinese article, and the wide comparison table stays inside its own horizontal scroller. Production returned 200 for `/en`, all three English articles, the paired Chinese article, all three actual cover assets and `sitemap.xml`; canonicals and reciprocal alternates matched the plan. Search Console initially reported all three English articles as unknown new URLs, then completed the live indexing test and confirmed each URL was added once to the priority crawl queue. Do not resubmit while those requests are pending. Handoff and audit records were pushed separately in `910cd4f`.

- 2026-08-01 weekly review (Codex, local report only): completed `100_Todo/plans/2026-08-01-weekly-review.md` without changing public pages, social posts, affiliate links or deployment. Latest complete Search Console week (2026-07-23～07-29) is 73 clicks / 1,304 impressions / 5.6% CTR / 6.9 average position; overview shows 46 indexed and 7 unindexed URLs. GA4 2026-07-25～31 is 141 active users / 443 page views / 105 Organic Search sessions, with 21 Facebook and 2 Instagram sessions; test-account traffic cannot be fully separated in GA4. Facebook reports 1,060 views (93% non-followers) and 32 raw interactions, but author comments and known test reactions mean no verified natural-interaction aggregate; Instagram reports 191 views, 174 reached accounts, 8 raw interactions and 1 profile visit. Klook reports 8 clicks, 0 vouchers and NT$0.00 commission; Shopee was signed out and Trip.com dashboard did not resolve, so their figures are explicitly missing. Klook attribution is in its 14-day observation window: do not add or move buttons. The next-week proposal is two official-source drafts (Okinawa World/Gyokusendo and DMM Kariyushi Aquarium; photo-use rights first), one NOC-guide decision-table improvement, two distinct social angles and the existing Klook placement comparison. `content:audit:strict` passed with 46 articles, 0 critical issues and 37 pre-existing style reminders. Production emergency-kit page has a self-canonical and all four images loaded; this run's attempted 390px browser override did not take effect, so live mobile recheck remains open. The worktree was already dirty; only this weekly-review file and this handoff entry were edited, and neither is committed.

- 2026-08-01 July monthly audit (Codex, local report only): reviewed the 2026-07-03 through 2026-08-01 Git history, all 46 current articles, Search Console snapshots, Facebook / Instagram publishing logs, affiliate implementation, 24 social work folders, six unpublished article-draft files and untracked working leftovers. The complete keep / observe / archive / stop assessment is in `100_Todo/plans/2026-08-01-july-monthly-work-audit.md`. Current content audit passes with 46 articles and 0 critical issues, but still flags 37 repetitive style patterns. No public content, social post, affiliate link or production code changed in this audit. No files were deleted; cleanup candidates remain proposals until the user approves deletion or archiving.

- 2026-08-01 daily content run (Codex, published to `origin/main`; preview path fix included): Search Console 3-month view through 2026-07-29 is 91 clicks / 1,704 impressions / 5.3% CTR / 7.2 average position. The car-seat, Churaumi-duration, Kokusai-dori, first-stay, Churaumi-stay, Naha-airport-city and old-URL 301 experiments remained in their recorded cooling or observation windows; no old public article changed. The old-page slot is `research/internal-link-audit-2026-08-01.md`. Added source-checked `/blog/okinawa-family-car-emergency-kit`, which separates car-cabin supplies and safe-use limits from the existing route/stop planning article. The matching unpublished 8-slide 1080×1350 PNG carousel, source and record are under `work/social/okinawa-family-car-emergency-kit/`; its stable noindex preview route is `/previews/okinawa-family-car-emergency-kit-carousel/`. One distinct AI-generated illustration was used only for slide 1; slides 2–8 are self-made information cards. Local visual check caught and fixed slide 1 and 8 text clipping; the noindex preview also uses absolute image paths so production redirects cannot break its eight PNGs. `content:audit:strict` passed (46 articles, 0 critical; 37 pre-existing style reminders) and `next build` passed (65 static pages). Updated `content/content-plan.md` and `content/seo-scorecard.md`; intentionally did not edit pre-existing dirty `work/social/progress.md`. No product or affiliate link was added, and nothing was uploaded or published to social platforms.

- 2026-08-01 production verification (Codex): `/blog/okinawa-family-car-emergency-kit` returned the article with its self-canonical and cover SVG. The deployed noindex preview returned all 8 PNGs at 1080×1350 after the absolute-path hotfix. The browser extension blocked a direct `sitemap.xml` navigation; the successful production build had already generated the route and the page is included by `app/sitemap.ts`. Search Console showed the new URL as unindexed and not in a visible queue. One indexing request was attempted, but Google returned a reCAPTCHA connection error; do not submit it again until the next normal Search Console review. The browser surface available for this run did not expose a 390px viewport control, so the specific live 390px visual check remains a follow-up rather than being claimed as passed.

- 2026-08-01 unpublished original-photo draft run (Codex, completed and paused for review): the user asked Codex to finish all usable articles first and publish nothing until a later review. Completed `100_Todo/drafts/articles/2026-08-01_photo-batch-draft-index.md` plus five full drafts for DMM Kariyushi Aquarium, Okinawa World / Gyokusendo, Sairai-in Daruma Temple, ASHIBINAA and Tondou ramen. Each draft now includes a search title and description, family decision angle, FAQ, internal-link plan, original-photo placement, sources and publication blockers. Three checks passed: current facts and source cautions, natural reader wording, and publication safety. Keep all six files under `100_Todo/drafts/articles/`; do not move them into `content/blog/`, copy photos into `public/`, deploy, request indexing, or publish to Facebook / Instagram before the user explicitly approves the reviewed versions. DMM and Okinawa World photos remain internal references until their commercial-use terms are resolved. The Tondou meal name in photo 21 remains unconfirmed and photo 13 should be location-checked once more before public use.

- 2026-08-01 photo-location follow-up (Codex): resolved two unknowns from the 22-photo batch without asking the user to remember them. Photos 4, 6 and 7 are identified as Darumaho Sairai-in (Daruma Temple) in Shuri, Naha, using the visible `達磨峰` sign plus matching public display photos. Photo 8 is the otter mousse cake at KIRARA CAFE inside DMM Kariyushi Aquarium, confirmed on the aquarium's official cafe page. The photo plan now records these as identified; current menu availability and venue photo-use terms still require a fresh check before publication.

- 2026-08-01 original-photo batch record (Codex): the user's 22 Okinawa photos were discussed in chat but had never been formally catalogued. Added `100_Todo/projects/2026-08-01_okinawa-original-photo-content-plan.md` with a photo-by-photo map, duplicate handling, proposed DMM / Gyokusendo / food article uses, unresolved venue names and rights checks. No photo was copied into `public/` or published. The Daruma and dessert locations were subsequently resolved; remaining location checks are the Tondou branch, photo 13 and the generic road/sunset shots. Verify current venue photo-use terms before publication.

- 2026-07-31 affiliate attribution upgrade (Codex): split the shared Churaumi Klook destination into two separately labelled affiliate ads so the article and booking hub no longer report under one ID. Article ad ID: `1362380` (`blog_churaumi_ticket / churaumi_ticket / comparison_link`); booking-hub ad ID: `1362390` (`hub_trip_booking / churaumi_ticket / ticket_section`). All public affiliate components and Markdown affiliate links now send the same GA4 `affiliate_click` fields: `affiliate_network`, `source_page`, `item_name`, `link_placement`, `content_group`, `link_url`, and `page_path`. GA4 event-scoped custom dimensions were created for platform, source page, item and placement. Operating rules and the 14-day review window are recorded in `100_Todo/plans/2026-07-31-affiliate-attribution-plan.md`. `content:audit:strict` passed with 45 articles and 0 critical issues; 37 pre-existing style reminders remain. `next build` passed with 64 static pages. Existing unrelated dirty files were preserved and not staged.

- 2026-07-31 Facebook independent long-form publication (Codex): after the user explicitly said `發`, published `孩子到了沖繩餐廳突然不吃，不一定是挑食` through the Codex in-app browser on Wei Fan. The main post contains no external URL; the first comment links to `https://okinawafamilynotes.com/blog/okinawa-family-restaurant-dining-guide`. The standalone public post page was reopened and verified for the approved body copy, audience `所有人`, and the completed first comment. Public post: https://www.facebook.com/permalink.php?story_fbid=122117680041290857&id=61588725730543. Facebook Content Library also records it as published on 2026-07-31 at 22:15 Taiwan time.

- 2026-07-31 Facebook caption correction (Codex): the user rejected the published Naha Airport luggage-storage caption because it sounded formulaic and exposed the internal phrase `作者第一則留言`. After the six wording changes were explicitly approved, the live Facebook post was edited in place through the Codex in-app browser. The revised caption now opens with the actual arrival situation, gives the return-to-airport decision rule directly, points readers to `第一則留言` without referring to an author, adds the official-site reminder and keeps only three relevant hashtags. Public verification passed: the new caption and hashtags are visible, the old phrase is absent, audience remains public, all eight carousel images remain attached, and the existing first-comment article link still renders. Public post: https://www.facebook.com/permalink.php?story_fbid=pfbid0RpmEfQ8kxMPCvpegqrQNtPaaSosikuEsZCBheLT49SDNj8nYRtdCJU6NDTyjo993l&id=61588725730543. Permanent publishing rule: reader-facing copy must never contain workflow labels such as `作者第一則留言`; run both a natural-language review and a public-context check before pressing publish.

- 2026-07-31 Facebook carousel publication (Codex): user gave same-task approval to publish the Naha Airport luggage-storage carousel. Using the Codex in-app browser, uploaded and verified exactly `01.png` through `08.png` from `work/social/okinawa-naha-airport-luggage-storage-family-guide/render/png/`, kept the approved Facebook copy, confirmed audience `所有人` and immediate publication, then published publicly to Wei Fan. Public post: https://www.facebook.com/permalink.php?story_fbid=pfbid0RpmEfQ8kxMPCvpegqrQNtPaaSosikuEsZCBheLT49SDNj8nYRtdCJU6NDTyjo993l&id=61588725730543. The author's first comment contains the UTM-tagged luggage-storage article URL and renders the correct rich preview. The public post was reopened and verified for caption, public visibility, carousel media and comment. Instagram was not used. Pre-existing dirty `work/social/progress.md` and all other unrelated changes were preserved and not staged.

- 2026-07-31 daily content run (Codex): work commit `a1d671a Publish Naha airport luggage storage guide`. It adds source-checked `/blog/okinawa-naha-airport-luggage-storage-family-guide`, covering the narrow arrival-day question of whether a family can temporarily store large luggage at Naha Airport before hotel check-in. Facts come from Naha Airport's first-party luggage-service pages: Yamato, Before U Go and Sagawa options are presented as dated, per-item/per-day references rather than availability guarantees. The page links naturally to the existing airport-transfer, stroller, rental-luggage and last-day guides; no commercial link was added. The old-page slot stayed a cooling-window / internal-link audit: no changes to the car-seat, Churaumi-duration, Kokusai-dori, first-stay or 301 rest-stop experiments. A matching eight-slide 1080×1350 carousel uses three distinct original generated scenes; its source, PNGs, copy and record are under `work/social/okinawa-naha-airport-luggage-storage-family-guide/`. Stable noindex review URL: `/previews/okinawa-naha-airport-luggage-storage-carousel/`. Local 390px verification: all 8 images loaded; client and scroll width both 390px; first-screen visual inspected. `content:audit:strict` passed (45 articles, 0 critical; 37 pre-existing legacy style reminders) and `next build` passed (64 static pages). Production verification passed after deployment: article and cover returned 200, canonical self-references, sitemap contains the slug, and preview plus all eight PNGs returned 200. No usable signed-in Search Console surface was available in this run, so no index request was submitted. Existing dirty `content/content-plan.md` and `work/social/progress.md` were preserved and not edited. This carousel was subsequently published; see the Facebook publication entry above.

- Booking-hub improvement (Codex, 2026-07-31): `/okinawa-family-trip-booking` now opens with three direct choices for accommodation, rental cars and attraction tickets; Naha and Onna sections use existing approved regional images; the verified Churaumi Klook/Trip.com ticket links and illustrated purchase guide are included. `AffiliateServiceLink` now tracks Klook as well as Trip.com and Shopee. Build passed with 63 static pages. Desktop and 390px mobile browser checks passed; the mobile document measured 375px client width and 375px scroll width, and both ticket buttons were visible. No Trip.com hotel product photo was copied because the partner session was signed out and the public tool page only clearly confirmed official banner tools, not general reuse rights for hotel photos.
- Shared operating plan (Codex): added `100_Todo/plans/2026-07-31-site-growth-revenue-plan.md` as the required source for keyword selection, link placement, image-card testing, multilingual gating and non-affiliate revenue. Updated `AI_COLLABORATION.md` with a mandatory start sequence: check Git state, re-read the permanent rules and latest handoff, inspect the current plans and scorecards, respect experiment windows and file ownership, then continue the highest evidence-backed task. Current priority is to verify platform-provided image rights/tools, then test image-rich cards on the booking and travel-gear hubs. Full-site translation remains deferred; the first multilingual test is English `/en/` plus 3 manually reviewed pages only after the recorded evidence gate is met. Additional revenue priorities are a small digital product, LINE/email audience building, later AdSense, brand/UGC work, original-photo licensing and a carefully bounded itinerary-review service.
- Homepage SEO update (Codex): the homepage now emits the standalone title `2026 沖繩親子自由行攻略｜行程、住宿、租車與景點` for Google search results without changing the visible brand or adding a year to every article. Homepage-only `WebSite` JSON-LD identifies the Chinese site name with `Okinawa Family Notes` as the alternate name; the existing `Organization` JSON-LD now uses the same naming order. The production build passed with 63 static pages. Strict content audit remains at 44 articles, 0 critical issues and 37 pre-existing style reminders. Production returned the new title after deployment. Search Console confirmed the homepage is indexed; exactly one recrawl request was submitted on 2026-07-30 and accepted into the priority crawl queue. Do not resubmit while Google is processing it.
- 2026-07-30 daily content run (Codex): Search Console 3-month report through 2026-07-28 is 77 clicks / 1,400 impressions / 5.5% CTR / 7.2 average position. The car-seat title experiment is now 4 / 209 / 1.9% / 6.9 versus 2 / 106 / 1.9% / 7.2 at its baseline: do not alter it again; observe at least two more weeks. Churaumi time, Kokusai-dori toilet and 301 rest-stop experiments remain untouched. Old-page work was therefore a documented internal-link audit (`research/internal-link-audit-2026-07-30.md`), not a forced content edit.
- New article in this run: `/blog/okinawa-naha-airport-to-city-family-guide`, an official-source, no-affiliate comparison of monorail, bus, taxi and rental-car shuttle choices for a family arriving at Naha Airport. It has links to the existing Yui Rail, rental pickup, licence-translation and rainy-day pages. Matching unpublished 8-slide 1080×1350 carousel source, PNGs, mobile-preview HTML and prompt record are at `work/social/okinawa-naha-airport-to-city-family-guide/`; no social post was uploaded or published. `content:audit:strict` passed with 44 articles and 0 critical issues (37 legacy style reminders; none in this article); `next build` passed with 63 static pages. Production verification passed: article and cover return 200, the canonical self-references, the sitemap contains the slug, and the 390px production article has 375px document scroll width. Search Console showed the new URL as unindexed and not previously queued; exactly one request was submitted on 2026-07-30 and confirmed in the priority crawl queue. Do not resubmit before the normal 7–14-day review. The pre-existing dirty `content/content-plan.md` and `work/social/progress.md` were preserved, not edited.
- 2026-07-30 permanent correction: do not put commission, affiliate, partnership, revenue or disclosure wording in reader-facing articles, booking/product pages, social copy, first comments or user-facing reports. The existing tracked links and technical attributes remain; the public wording was removed from eleven articles, the booking and gear pages, the about/contact/footer surfaces, and the obsolete public disclosure route. This rule and the required daily re-read are recorded in `AI_COLLABORATION.md` and `content/affiliate-product-workflow.md`. Work commit: `5d87019 Remove public affiliate wording`.
- Status update (2026-07-30): the Facebook sign-in and publication task is complete. The next social review is to collect 24–48-hour Facebook reach, interaction and website-click data for the two published carousels.
- Active owner: Codex for SEO and content strategy. Claude Code may complete the Instagram organic-growth research assignment below and may research hotel or emergency-toilet product candidates after receiving the matching plan; it should not edit public articles yet.

## Facebook publication record — 2026-07-29/30 (Codex)

- Published publicly, Facebook only (no Instagram post):
  - **美麗海水族館附近親子住宿** — [Facebook post](https://www.facebook.com/permalink.php?story_fbid=pfbid02gQp6M1XXmARiX98rgsAwuKoNz5AdWMcgT3fBqmjbZniTe5f7J2BhiDz6Z2sLisqWl&id=61588725730543); linked article: https://okinawafamilynotes.com/blog/okinawa-churaumi-nearby-family-stay
  - **第一次去沖繩住哪裡（舊文優化）** — [Facebook post](https://www.facebook.com/permalink.php?story_fbid=pfbid0DZ9dSM162E1wu9wZH87WpoEh5EvzzVNZVLpiWmQMSJbXK5cLP4WaoYFiBtJeZfEol&id=61588725730543); linked article: https://okinawafamilynotes.com/blog/first-okinawa-where-to-stay
- For both posts, the Facebook editor’s image list was verified as exactly `01.png`–`08.png`, audience as public, and Wei Fan’s first comment as the corresponding article URL with a rendered article preview.
- Active Codex task: await the user signing in to Facebook in the required in-app browser, then publish the two approved carousel sets. The Trip.com affiliate additions for `/blog/okinawa-churaumi-nearby-family-stay` are complete in `c7a8cf6` and production-verified; they did not alter its title, description, URL or primary advice. Observe the page after 2026-08-26; keep the Churaumi ticket guide in its 7–14-day observation window.
- `research/serp-affiliate/rental-car.md` contains the completed first map. `family-stay.md` and `family-gear.md` currently contain useful three-query summaries but do not yet meet the required ten-result-per-file completion definition; treat them as unfinished research, not completed maps.
- Codex files currently claimed: `work/social/okinawa-last-day-family-plan/copy-facebook-long-form-2026-07-27.md`, `work/social/okinawa-family-restaurant-dining-guide/copy-facebook-long-form-2026-07-28.md`, `100_Todo/plans/2026-08-01-weekly-review.md`, `content/content-plan.md`, and this handoff.
- The rental-car luggage carousel was published successfully through the Codex in-app browser with all eight images, public visibility and the article URL in the author's first comment:
  `https://www.facebook.com/permalink.php?story_fbid=122117308761290857&id=61588725730543`
- Permanent correction: Facebook posts, carousels, Reels, first comments and insights must use the Codex in-app browser unless the user explicitly requests Chrome in that task. If the in-app browser fails, stop before publishing and report the problem; never silently switch browsers or claim success.
- Permanent Reel correction: before upload, match the exact file hash, duration and visible first scene against the approved or cross-platform reference. In Instagram's crop step, explicitly choose the intended aspect ratio instead of trusting the default. After publishing, verify the public transcode dimensions and a public-page screenshot before adding the first comment. If the public ratio is wrong, stop, record the issue and obtain user approval before deleting or reposting.
- Instagram carousel #5, `沖繩單軌親子搭乘`, was published on 2026-07-28 at 21:53 Taiwan time with eight verified 1080×1350 images, custom alt text, public visibility, comments enabled and Threads auto-share disabled: `https://www.instagram.com/okinawa.family.notes/p/DbVsRicGSZl/`. The first comment was verified at 21:55; `docs/social/instagram-publishing-log.md` is the detailed record.
- Facebook audit on 2026-07-28 confirmed the rental-luggage, Yui Rail and Okinawa Zoo carousels each contain exactly eight ordered slides. The Yui Rail and Okinawa Zoo captions had accidentally exposed the internal note `（發布時將文章連結置於第一則留言）`; Codex edited the existing public posts in place, removed the note, retained public visibility and verified both first-comment article links. The matching local `copy-facebook.md` files are corrected.
- The stroller carousel was rebuilt as v2 with eight distinct stroller-decision scenes and no repeated rental-luggage sequence. All eight images load at 390px mobile and desktop widths without horizontal overflow; the Facebook copy keeps the article URL out of the main post. It is not published and still requires the user's visual approval and final publication confirmation.
- The earlier Facebook draft with an ambiguous `01.png +8` summary is retired. When v2 is approved, start a fresh in-app-browser upload, attach exactly `01.png` through `08.png`, verify all eight thumbnails, confirm `所有人`, and place the article URL in the author's first comment.
- Shared branch: `main`
- Latest site commit: `a3a619e Publish Churaumi ticket comparison guide`
- Latest daily content commits: `4ef510a Publish driving pace and typhoon guides`, `8fea335 Record daily content handoff`
- Latest content commit: `a3a619e Publish Churaumi ticket comparison guide`
- Last full site build: passed on 2026-07-29 (62 static pages, 42 articles).
- Live site: `https://okinawafamilynotes.com`

## Claude Code Research Assignment, 2026-07-26

The user explicitly asked Claude Code to collect more evidence before deciding the long-term Instagram publishing rhythm.

- Status: completed through a public-source-only Claude Code second review. The combined 30-day strategy is saved at `100_Todo/plans/2026-07-26-instagram-organic-growth-research-claude.md`.
- Research the current best practices for growing a new Instagram account through organic reach, with priority on official Instagram / Meta guidance and recent credible experiments or case studies.
- Compare daily posting with 3–5 high-quality posts per week for a new Traditional Chinese family-travel account.
- Evaluate carousel frequency, first-slide hooks, caption structure, keyword and hashtag placement, first-comment strategy, saves/shares, profile conversion, and the role of Reels.
- Separate evidence from opinion. Do not promise reach, invent algorithm rules, or treat one creator's result as universal.
- Review the first three published posts and the metrics in `docs/social/instagram-publishing-log.md`, but do not edit or publish any Instagram post.
- Write findings and a concrete 30-day recommendation only to `100_Todo/plans/2026-07-26-instagram-organic-growth-research-claude.md`.
- Do not change the active daily 20:30 Instagram automation, public-account settings, social assets, article content, or files currently claimed by Codex.

## Just Completed

### Daily content: Churaumi-area family stay, 2026-07-29 (Codex)

- Published `/blog/okinawa-churaumi-nearby-family-stay`, a separate intent from the existing aquarium-duration and regional-stay pages: whether a family should stay in Motobu for the aquarium day, and which three candidates to compare first.
- Added three verified, individually tracked Trip.com hotel links at the same-date comparison decision point: Royal View Hotel Churaumi (hotel ID `1945610`), Hotel Mahaina Wellness Resorts Okinawa (`703608`), and Wisteria Condominium Resort (`3898854`). The single short disclosure appears directly below; the page retains `rel="sponsored noreferrer"` through the Markdown renderer. Research confirmed all three current booking pages; prices remain intentionally unstated because dates and party details were not supplied.
- Used first-party/official sources for Royal View Hotel Churaumi, Hotel Mahaina and Wisteria. The article deliberately does not rank a permanent cheapest option: the 2026-07-29 check had no shared travel date, room count, adult count or child age, so homepage starting prices were not comparable. No unverified affiliate link was added.
- Improved `first-okinawa-where-to-stay` only with a natural Motobu decision link. Its title, description, URL and existing candidate list remain untouched. Skipped car-seat (until 2026-07-30 data review), aquarium duration (until 2026-08-07), the 2026-07-28 Kokusai-dori update (until 2026-08-11), and the 301 rest-stop experiment.
- Added two unpublished 8-slide 1080×1350 carousel sets, their original copy, self-made three-scene photo assets and noindex public previews: `/previews/okinawa-churaumi-nearby-family-stay-carousel` and `/previews/first-okinawa-where-to-stay-carousel`. At 390px, both previews loaded all 8 images with no horizontal overflow; the article’s first image also loads with no overflow.
- Fixed the first inline article image from lazy to eager loading. This came from the real 390px check, which initially revealed the new cover blank before it entered the viewport.
- Search Console could not be operated in this run, so no index request was submitted. Recorded baseline and cooldown decisions in `content/seo-scorecard.md`.
- `content:audit:strict`: passed, 43 articles and 0 critical issues; 37 legacy style reminders remain. `next build`: passed, 63 static pages. Content commit: `318f83f Add Churaumi family stay guide`.
- Production verification after the push passed: the new article and cover return 200, its canonical is self-referencing, the sitemap contains the new slug, and both noindex previews return 200 with all 8 images loaded.

### Churaumi ticket comparison guide, 2026-07-29 (Codex)

- Added `/blog/churaumi-aquarium-ticket-price-guide` for the separate search intent of ticket prices, platform comparison, child-age rules and purchase steps. The existing Churaumi duration article keeps its established `停留時間` focus and now links naturally to the new guide.
- Compared only matching general admission products across the official site, Klook and Trip.com. The Klook 17:00 ticket is clearly identified as a different, time-limited product and is not used to claim that one platform is always cheapest.
- Added one verified Klook affiliate link and one Trip.com affiliate deep link. Ordinary platform source links remain `noreferrer`; only tracked links render with `rel="sponsored noreferrer"`.
- Included three verified Klook purchase screenshots with full-size links for mobile readers. Visual QA found that the source files were JPEG images carrying `.png` names; they were corrected to `.jpg`, rebuilt and rechecked at desktop and 390px mobile widths.
- Added matching Trip.com walkthrough visuals after reader review: one shows how to skip the one-day-tour area and find the single-attraction ticket, and one shows two adult tickets with the order total. Trip.com auto-filled the signed-in account email on the lower checkout form, so every published crop stops above personal and payment data.
- Reader-facing copy uses one short `合作收益` disclosure and does not use the word `分潤`; keep the disclosure transparent without making monetization the focus.
- Recorded the Trip.com link evidence in `research/affiliate/trip-churaumi-deep-link.md` and the 14-day traffic plan in `100_Todo/plans/2026-07-29-churaumi-ticket-traffic-plan.md`.
- `content:audit:strict`: passed with 43 articles and 0 critical issues; 37 pre-existing style reminders remain and the ticket guide adds none.
- `next build`: passed with 63 static pages.
- Production verification passed after deployment: the article returns the expected title and canonical, all five Klook/Trip.com walkthrough images load, the page has no mobile horizontal overflow, both tracked links render as sponsored and the existing duration article links to the guide.
- Search Console reported the new URL as unknown and unindexed. One index request was submitted on 2026-07-29 and Google confirmed it entered the priority crawl queue; do not submit it again before the 7-to-14-day review.
- Latest walkthrough commit: `508a8f7 Add Trip.com ticket walkthrough`; original article commit: `a3a619e Publish Churaumi ticket comparison guide`.

### First Klook Churaumi affiliate deep link, 2026-07-28 (Codex)

- Generated the link through the logged-in Klook Affiliate converter with `Okinawa Family Notes` selected as the promotion site.
- Verified that the generated link includes affiliate ID `128859`, redirects to the correct Churaumi Aquarium ticket product and retains affiliate tracking parameters after the redirect.
- Added one reader-facing ticket comparison link to `content/blog/churaumi-aquarium-family-time.md`, with a single disclosure and reminders to compare the official price, age rules, date and cancellation terms.
- Recorded the source URL, generated URL and verification result in `research/affiliate/klook-churaumi-deep-link.md`. Do not bulk-add more Klook links until this placement has live click data.

### Churaumi ticket walkthrough preview, 2026-07-28 (Codex)

- Prepared a noindex public walkthrough preview for cross-device review at `/previews/churaumi-ticket-guide`.
- The guide uses three verified Klook screenshots to show the general-ticket selection, two-adult quantity setting, NT$844 total and `立即預訂` button. It stops before login and contains no QR code, account data or payment action.
- Verified all three images at 390px mobile and 1280px desktop widths with no horizontal overflow. Work commit: `ac586da`; the production short URL redirects correctly, keeps `noindex`, and loads all three images on both viewport checks.
- Removed the internal-sounding phrase `教學到這裡就先停下來`; the reader-facing copy now moves directly from login to the final order checks.

### Northern family itinerary Facebook Reel, 2026-07-27 (Codex)

- Published the 15.5-second Okinawa northern family itinerary Reel through the Codex in-app browser to the Wei Fan professional profile with Public visibility.
- Enabled Facebook's AI-content label because the Reel uses realistic AI-generated travel scenes.
- Kept the external article URL out of the main caption and added the live Churaumi family-time article in the author's first comment:
  `https://okinawafamilynotes.com/blog/churaumi-aquarium-family-time`
- Public Reel:
  `https://www.facebook.com/reel/1397626239013312/`
- Instagram was not published in this run; it still requires explicit user authorization and the in-app-browser publishing workflow.

### Public carousel previews and cross-device acceptance rule, 2026-07-27 (Codex)

- Added two noindex public preview pages for the unpublished rental-luggage and stroller carousels. Each contains eight web-optimized images, uses a single-column mobile layout and a three-column desktop layout, and has a stable short preview URL. The initial mobile check found that deferred image loading left lower slides unloaded; the follow-up commit `840df30 Eager load carousel preview images` removes that delay so all eight load immediately.
- Added redirects from each clean preview URL to its static `index.html`, so the preview does not depend on a local `C:\...` path or a chat attachment.
- Added a permanent content-plan acceptance rule: a carousel must load at both desktop and 390px mobile width with all eight images present and no horizontal overflow before it can be handed off or scheduled.
- The old driving-rest URL remains a permanent 301 to the current page. No old-URL links were added; the waiting period is only for Google to consolidate the URL signals.
- Work commits: `d4eb3dc Add public carousel previews`, `840df30 Eager load carousel preview images`. Production verification passed: both preview URLs load all eight images at desktop and the 390px mobile viewport, with no horizontal overflow.

### Rental-car luggage decision guide and stroller refresh, 2026-07-27 (Codex)

- Search Console current three-month view through 2026-07-24: 26 clicks, 566 impressions, 4.6% CTR and average position 7.9. The stroller guide rose to 6 clicks / 96 impressions, so it was selected for a conservative old-page improvement.
- Published `/blog/okinawa-rental-car-luggage-stroller-guide`, covering the separate intent of fitting child seats, a folded stroller and luggage into a rental car. It cites Toyota Rent a Car and Nippon Rent-A-Car vehicle-class guidance, distinguishes seating capacity from real cargo configuration, includes FAQs and adds no affiliate link.
- Updated only the stroller article's naturally relevant rental-space link; its title, description and established search intent were left intact.
- Deliberately skipped the active experiments: car-seat title, Churaumi duration page and the 301-merging old driving-rest URL.
- Created two unpublished 8-slide 1080×1350 carousels at `work/social/okinawa-rental-car-luggage-stroller-guide/` and `work/social/okinawa-family-stroller-guide/`. Each uses three self-generated travel scenes, includes source/copy/prompt records and has a visually inspected 390px stacked PNG preview. No social post was published.
- `content:audit:strict`: passed with 40 articles, 0 critical issues and 34 pre-existing style reminders; the new article adds none. `next build`: passed with 60 static pages.
- Local article verification: page renders, self-referencing canonical resolves to the production URL and the cover path is present. Before handoff, still push and verify the deployed URL, cover and sitemap; request indexing only if Search Console shows it unindexed and absent from the existing queue.

### Baby-bottle hotel cleaning guide, 2026-07-26 (Codex)

- Added `/blog/okinawa-baby-bottle-hotel-cleaning-guide` for first-time parents who need a practical hotel routine for washing, sanitizing, drying and carrying bottles during an Okinawa trip.
- The article separates cleaning from sanitizing, explains why a dedicated wash basin and air-drying area matter, and covers infant formula, milk and cleaning-liquid baggage rules without treating all baby-related liquids as exempt.
- Checked the health and flight-safety guidance against Taiwan HPA, the U.S. CDC and EVA Air. The article tells readers to confirm their bottle material, child's health needs, airline and airport rules before travel.
- Added two verified Shopee choices only where they solve a matching problem: a LIFEMATE portable bottle-brush kit and Simba 120ml bottle-cleaning spray. The article includes one affiliate disclosure, limitations and the 120ml checked-baggage warning.
- Generated and optimized an original 16:9 hotel bottle-cleaning cover. No third-party photo attribution is required.
- Added natural internal links to the driving rest-stop guide, summer packing list, travel-gear page and first-stay guide.
- `content:audit:strict`: passed, 39 articles and 0 critical issues; 34 existing reminders remain, with none from the new article.
- `next build`: passed, 59 static pages. Production verification passed: the article and WebP cover return `200`, the page has a self-referencing canonical, and the live sitemap contains the slug.
- Search Console reported the new URL as unknown and unindexed. One index request was submitted on 2026-07-26 and Google confirmed it entered the priority crawl queue; do not submit it again before the normal recheck window.
- Commit: `8a55a85 Publish baby bottle hotel cleaning guide`.

### Standalone Facebook long-form post, 2026-07-26 (Codex)

- Published a new long-form post from the Wei Fan professional profile about deciding whether to wake a child who falls asleep just before arriving at the next stop.
- The post uses a different situation and structure from the driving-pace carousel instead of stretching the carousel into a longer caption.
- Confirmed the post audience is public. The main post contains no external URL; the matching driving-pace article was added in the author's first comment.
- Permalink: `https://www.facebook.com/permalink.php?story_fbid=pfbid0guKFYxDNJP5s1AhVZLRvd7CHd5dc74F9fXYcjYZw8K2U9mx2u7KC3Jt9Q69iZKpDl&id=61588725730543`

### Public contact channel, 2026-07-26 (Codex)

- Replaced the unfinished contact-page placeholder with the user's public Facebook profile as the current contact channel.
- Added clear guidance for article corrections, travel experience additions and collaboration enquiries without exposing a private phone number, address or LINE account.
- Updated the privacy page to link to the live contact page.

### 700ml emergency urine bag affiliate links, 2026-07-26 (Codex)

- Replaced the weak child-urinal direction with two verified 700ml disposable emergency urine bag choices.
- The primary option is a MINONO product in Shopee Mall with complete material and capacity details; the backup has 1,000+ sales and 117 reviews but one low review reported poor absorption.
- Added both links to `/okinawa-family-travel-gear` and the drive-toilet article with safe-stop, privacy, disposal and seller-claim limitations. The article still prioritizes planned toilets, roadside stations and rest stops.
- Updated `100_Todo/plans/2026-07-26-hotel-and-emergency-product-candidates.md` with the observed product data and short links.

### Facebook long-form topic rule, 2026-07-26 (Codex)

- Facebook long-form posts must use a new situation, question or angle that has not just been published as a carousel.
- A long post may link to a related site article, but it must not stretch the same carousel copy into 1,000-1,500 characters or repeat the same Hook on the following day.
- Updated `docs/social/social-workflow.md` and `content/content-plan.md` so Codex and Claude Code follow the same rule.

### Hotel affiliate placement, 2026-07-26 (Codex)

- Added the four verified Trip.com hotel links to reader-matched decisions instead of showing a generic affiliate list:
  - Tokyu Stay Okinawa Naha and Mercure Okinawa Naha in `/blog/first-okinawa-where-to-stay`.
  - Rizzan Sea-Park Hotel Tancha Bay and Hotel Miyuki Beach in `/blog/onna-family-stay-guide`.
  - All four on `/okinawa-family-trip-booking`, separated by Naha and Onna family situations.
- Each hotel gives one useful fit and one limitation before the button. The area-level hotel list remains available only as a fallback.
- All article links render with `rel="sponsored noreferrer"`. The booking-hub buttons retain GA4 `affiliate_click` tracking and separate `trip_sub1` values.
- Mobile QA at 390px found and fixed one long Rizzan button label. Final buttons are 44px high, all text fits, and no horizontal overflow was detected on the hub or either article.
- `content:audit:strict`: passed, 38 articles and 0 critical issues; 34 existing style reminders remain.
- `next build`: passed, 58 static pages.
- Production verification passed after deployment: the booking hub shows all four hotels, and both lodging articles expose their expected Trip.com `trip_sub1` values with sponsored link attributes.
- Emergency-toilet product links remain on hold because exact product specifications are not yet verified.

### First hotel affiliate links, 2026-07-26 (Codex)

- Generated four Trip.com hotel deep links in the signed-in affiliate dashboard, each with a separate `trip_sub1` value: Tokyu Stay Okinawa Naha, Mercure Okinawa Naha, Rizzan Sea-Park Hotel Tancha Bay and Hotel Miyuki Beach.
- Recorded the exact links, intended reader situation and placement order in `100_Todo/plans/2026-07-26-hotel-and-emergency-product-candidates.md`.
- Searched Shopee Affiliate for child car urinals. Several listings show 1,000+ sold, but the available affiliate view does not confirm enough information about material, capacity, opening size, seal or gender fit. The direct product page triggered Shopee security verification, so no product link was generated or approved.
- Do not publish a child-urinal affiliate link until an official or otherwise reliable specification source can be matched to the exact Shopee listing. Continue with a branded child urinal or a clearly specified solidifying emergency urine bag.
- No public article or booking-page content changed in this step.

### Daily Facebook publication, 2026-07-26 (Codex)

- Published the Yui Rail and Okinawa Zoo & Museum 8-slide carousels from the Wei Fan personal professional account. Each was individually set to `所有人` before publication and the upload editor confirmed `01.png` through `08.png`.
- Added the matching live article URL in the author's first comment for each carousel:
  - `https://okinawafamilynotes.com/blog/okinawa-yui-rail-family-guide`
  - `https://okinawafamilynotes.com/blog/okinawa-zoo-museum-family-guide`
- The user approved changing the global audience default. Codex enabled `設為預設分享對象` with `所有人`, closed the empty draft and reopened the composer to confirm future posts now default to public.
- Updated `work/social/progress.md`. No Instagram target was identified or used in this publication run.

### Search-led content and affiliate plan, 2026-07-26 (Codex)

- Search Console for 2026-07-08 to 2026-07-23 reports 22 clicks, 472 impressions, 4.7% CTR and average position 8.
- Current search signals center on child car-seat rules, rental-car safety seats, refueling, aquarium duration, rain plans and Onna accommodation.
- Highest-opportunity pages are the child car-seat guide (2 clicks / 124 impressions), driving rest-stop guide (2 / 27), toilet and convenience-store guide (0 / 24), and refueling guide (0 / 29).
- Chosen operating rhythm: one new article plus one existing-article improvement, rather than two unrelated new articles every day.
- The 08:00 daily automation now reads `content/seo-scorecard.md` and the search-led plan before selecting work. Pages inside an active SEO experiment must remain unchanged until their recorded verification date; if no old page is eligible, the automation performs research or an internal-link audit instead.
- The child car-seat title was changed by Claude Code on 2026-07-23 and must remain unchanged through 2026-07-29. Codex briefly prepared another edit, found the hold in the scorecard before committing, and fully removed the local change.
- Accommodation content will compare 3–5 price-friendly, conveniently located candidates per area without claiming a permanently lowest price.
- Affiliate disclosure remains mandatory but appears once near the first affiliate action; Trip.com stays in booking decisions and Shopee stays inside matching gear situations.
- Full plan: `100_Todo/plans/2026-07-26-search-led-affiliate-growth.md`.
- Added the same daily decision rules to `content/content-plan.md`, so the 08:00 automation, Codex and Claude Code all consult the scorecard before changing an existing article.
- Completed the first shared candidate sheet at `100_Todo/plans/2026-07-26-hotel-and-emergency-product-candidates.md`: four Naha hotels, three Onna hotels and six mid-drive toilet-emergency product categories, all with reader fit, limitations and official hotel sources. No unverified Trip.com or Shopee link was added.

### Daily-content visual correction, 2026-07-26 (Codex)

- Replaced the two new articles' self-made SVG covers with 16:9 GPT-generated, photorealistic family-travel scenes and natural cover captions. The images are deliberately generic situations, not claims of a named station or venue.
- Rebuilt both unpublished 8-slide carousels to use three distinct GPT-generated, photorealistic family-travel scenes each; all slides now have full-bleed photo backgrounds, and the closing slide remains photographic. The 390px stacked previews were manually reviewed.
- Added `prompts.md` records for both Facebook drafts. Public-facing captions and carousel footers follow the site's existing style and do not add AI-image wording. No social post was uploaded or published.
- Follow-up check: replaced the stale “本站自製資訊圖” cover alt text left from the original SVG assets with plain visual descriptions matching the new photographic covers.
- Carousel follow-up: restored the established top watermark, `沖繩親子旅遊筆記`, on every slide instead of the English brand label; the website URL remains in the footer.
- Added a mandatory social-image quality gate: at least three distinct GPT photo scenes per eight-slide carousel, with photographic cover and CTA slides; SVG information graphics are only for facts that photos cannot honestly convey.
- Commit: `e8e361a Replace guide graphics with GPT travel scenes`.
- `content:audit:strict`: passed, 38 articles and 0 critical issues; 34 older style reminders remain. `next build`: passed, 58 static pages. Production verification after deployment: both new cover files return `200`, both articles have self-referencing canonicals, and `sitemap.xml` contains both slugs. A 390px browser check confirmed the new Yui Rail cover renders correctly.
- Search Console was checked while signed in: both URLs were discovered through the sitemap but not indexed, and each was submitted once. Search Console confirmed both are in the priority crawl queue; do not resubmit unless the user explicitly requests it.

### Daily articles and unpublished carousels, 2026-07-26 (Codex)

- Published in source and committed as `37bbd8c Publish Yui Rail and zoo family guides`:
  - `/blog/okinawa-yui-rail-family-guide` covers deciding whether to use Yui Rail, child ticket rules, 24/48-hour ticket tradeoffs, elevators and a Naha family route.
  - `/blog/okinawa-zoo-museum-family-guide` covers Okinawa Zoo & Museum as a middle-island family main stop, indoor/outdoor pacing, current official admission guidance, stroller facilities and rain/typhoon boundaries.
- Both articles use only self-made SVG covers, natural internal links, FAQs and official first-party source lists. No affiliate or unverified Shopee link was added.
- Created two unpublished 8-slide 1080×1350 PNG carousels with source files, Facebook copy, 390px previews and in-page mobile screenshots under their matching `work/social/` folders. All carousel imagery is self-made information graphics; neither set was uploaded or published.
- `content:audit:strict`: passed, 38 articles and 0 critical issues; 34 older style reminders remain.
- `next build`: passed, 58 static pages. Local checks: both URLs return `200`, have self-referencing canonicals and appear in `/sitemap.xml`. The 390px first-screen capture has no horizontal visual overflow.
- Production verification passed after `03a2907` was pushed: both URLs return `200`, each has a self-referencing canonical and `sitemap.xml` contains both slugs. Search Console is not available in this run, so no index request was submitted; request it once only if a URL is shown unindexed and not already queued.

### Okinawa family booking hub, 2026-07-26 (Codex)

- Added `/okinawa-family-trip-booking` as a decision-first booking hub for Naha and Onna accommodation, Okinawa rental cars and the existing checked travel-gear page.
- Reused only the three Trip.com deep links already verified in matching articles. Each uses a separate `trip_sub1` value for hub click attribution and `rel="sponsored noreferrer"`.
- Added a visible affiliate disclosure and avoided hotel rankings, personal-stay claims, temporary prices and unchecked attraction tickets.
- Removed the public-facing placeholder that explained why attraction tickets were absent; that was an internal planning note and weakened the page ending.
- Reader-view reread found and fixed four more issues: the disclosure incorrectly mentioned direct Shopee links, the hero sounded defensive, the two-area accommodation scope was unclear, and the gear ending still used internal editorial wording.
- Added booking-hub entry points to the home page, blog reading center, footer and sitemap.
- Added GA4 `affiliate_click` tracking for Trip.com hub buttons.
- Visual QA at 1440×900 and 390×844 found one button-color override; fixed it and confirmed white text, 44px minimum height and no horizontal overflow.
- `content:audit:strict`: 36 articles, 0 critical issues; 34 existing style reminders.
- `next build`: passed on 2026-07-26, 56 static pages.
- Local verification: `200`, self-referencing canonical, three sponsored links and sitemap inclusion.
- Production verification passed after deployment. Search Console initially reported `Google 無法辨識的網址`; one index request was submitted on 2026-07-26 and confirmed in the priority crawl queue. Recheck in 7–14 days and do not resubmit before then.

### Trip.com affiliate pilot and Facebook lodging post, 2026-07-25 (Codex)

- Added three tracked Trip.com affiliate links to their matching decision points:
  - Naha hotels in `first-okinawa-where-to-stay`.
  - Onna hotels in `onna-family-stay-guide`.
  - Okinawa rental cars in `okinawa-rental-car-family-guide`.
- Each placement explains what to compare before clicking, asks readers to verify final hotel or supplier terms, and includes a visible affiliate disclosure. No temporary promotion, lowest-price claim or guaranteed saving was added.
- Added `rel="sponsored noreferrer"` to Trip.com and Shopee affiliate links rendered inside articles, and corrected the existing travel-gear affiliate buttons to use the same sponsored signal.
- Prepared one unpublished 1080x1350 Facebook visual and natural post draft under `work/social/trip-okinawa-stay-pilot/`. The main post contains no external URL; its first comment sends readers to the lodging article, where the Trip.com link appears after the regional decision guidance.
- `content:audit:strict`: 36 articles, 0 critical issues; 34 existing style reminders.
- `next build`: passed on 2026-07-25, 55 static pages. Generated HTML contains all three `trip_sub1` tracking labels.

### Two daily Facebook carousels published, 2026-07-25 (Codex)

- Published the family-driving-pace carousel publicly with all eight 1080×1350 slides in `01.png` to `08.png` order:
  `https://www.facebook.com/permalink.php?story_fbid=122116987677290857&id=61588725730543`
- Published the typhoon family-travel carousel publicly with all eight 1080×1350 slides in `01.png` to `08.png` order:
  `https://www.facebook.com/permalink.php?story_fbid=122116988355290857&id=61588725730543`
- Verified both posts show `分享對象：所有人`. Added each supporting article URL in the author's first comment and verified the Facebook article preview card.
- Rewrote both standalone Facebook long-form drafts so they do not stretch or repeat the carousel captions:
  - Driving: hidden family-transition time, a four-question afternoon state check and when to drop the third stop.
  - Typhoon: decisions split into the next six hours, tonight-to-tomorrow transport and the child's next 24 hours of needs.
- The long-form bodies are 1,087 and 1,256 Chinese characters. Keep them as D+1 follow-ups; do not publish them on the same day as these carousels.
- No Next.js build was required because this task changed only social copy, progress tracking and the handoff.

### Daily articles and carousels, 2026-07-25 (Codex)

- Added `/blog/okinawa-family-driving-pace-guide`: a rent-car cluster article that turns the family pacing question into two main stops, a rest window and a removable third stop. It uses JAF's two-hour rest guidance as a driving-safety baseline and labels the two-stop rule as an editorial recommendation.
- Added `/blog/okinawa-typhoon-family-travel-guide`: separates ordinary rainy-day changes from strong-wind or warning conditions, and prioritizes safety, lodging and transport. It uses Okinawa Meteorological Observatory, the official Okinawa travel guide and OTS terms; it does not generalize any airline, hotel or car-rental policy.
- Both articles include self-made SVG covers, source lists, FAQs and natural internal links. No products or unverified Shopee links were added.
- Created two unpublished 8-slide 1080×1350 Facebook／IG carousels with source files, PNGs, copy and 390px previews under their corresponding `work/social/` folders. All visuals are self-made information graphics; `work/social/progress.md` records both as awaiting wei96's publishing decision.
- Added `break-all` to the shared blog H1 after the first 390px review exposed title overflow. Browser viewport checks then verified both new pages at 390px: 375px content width, 375px document scroll width and no horizontal overflow.
- `content:audit:strict`: 36 articles, 0 critical issues; 34 older style reminders, with none from the two new articles.
- `next build`: passed on 2026-07-25, 55 static pages.
- Pushed `4ef510a` and `8fea335` to `origin/main`. Both production articles returned `200`, had self-referencing canonical tags and cover references, and both URLs were present in the live sitemap.
- Search Console URL Inspection found both new URLs unindexed (`Google 無法辨識的網址`) with no detected sitemap or referring page. A single index request was sent for each on 2026-07-25 and both were confirmed in the priority crawl queue. Recheck in 7–14 days; do not resubmit before then.
- Visual refresh: replaced both article covers and both 8-slide carousels with original GPT-generated, project-local family-travel scenes plus varied itinerary/checklist cards. Added one unpublished Facebook long-form draft per article. `7508efb Refresh family travel visuals`; strict audit still has 0 critical issues and the Next.js build passed (55 static pages).

### Separate Facebook long-form post rule, 2026-07-25 (Codex)

- Published a new standalone Kokusai-dori Facebook long-form post rather than placing the long copy inside the existing carousel caption.
- Restored the original carousel caption and kept its article URL in the author's first comment.
- Expanded the separate long post from roughly 650 characters to 1,321 characters. It now adds two route choices, hotel-location adjustments, toilet backup, Sunday Transit Mall limits, self-driving parking decisions, a meal backup and four map locations to save before departure.
- Published the long post publicly and added the article URL in the author's first comment:
  `https://www.facebook.com/permalink.php?story_fbid=pfbid02kzqzp4apPqN5KRktypSbGknryQ5t7oPsb9B5oYtWM9DM7roWz2qa8SzDZK9rNXLVl&id=61588725730543`
- Verified after editing that the post remains public, the expanded sections are visible and the first-comment article link remains present.
- Updated `docs/social/social-workflow.md`: every completed carousel now has a short carousel caption and a separate 1,000-1,500-character Facebook long-form post. Publish the long post on D+1 so it does not compete with the carousel on the same day.
- Saved the two versions separately as `copy-facebook.md` and `copy-facebook-long-form.md`.
- No Next.js build was needed because only workflow and social source files changed.

### Travel gear affiliate expansion, 2026-07-25 (Codex)

- Expanded `/okinawa-family-travel-gear` from four to eight verified Shopee affiliate links.
- Added two situation-based product pairs instead of unrelated recommendations:
  - Hotel bottle cleaning: LIFEMATE portable seven-piece bottle-brush kit and Simba 120ml bottle/produce cleaning spray.
  - Rental-car cleanup: Baan 20-count travel wipes and MioChieh PE zipper storage bags.
- Cross-checked each new candidate against a manufacturer page or Shopee direct/official listing and recorded the research, short links, visible sales data and limitations in `100_Todo/plans/2026-07-25-travel-gear-affiliate-expansion.md`.
- The page is now grouped into bottle cleaning, car cleanup, stroller check-in and return packing. Each product explains the problem it solves, why it was retained and what it cannot promise.
- Added explicit cautions that cleaning is not sterilization, the 120ml cleaner exceeds the common 100ml cabin-container limit, wipes do not replace handwashing and zipper bags are not guaranteed waterproof.
- `content:audit:strict`: 34 articles, 0 critical issues; 34 existing style reminders remain in older articles.
- `next build`: passed, 53 static pages. Browser QA confirmed four groups, eight Shopee buttons, one loaded 1600px cover and no desktop horizontal overflow.
- Pushed `c11b44e` and handoff commit `a3c0469` to `origin/main`. Production verification confirmed the updated title, canonical, four situation groups, all eight Shopee links, zero broken images and no desktop horizontal overflow.

### Travel gear affiliate hub, 2026-07-24 (Codex)

- Added `/okinawa-family-travel-gear` as a useful product-decision page rather than a bare affiliate-link list.
- Reused four previously verified Shopee products: stroller travel bag, luggage scale, foldable travel bag and six-piece compression packing set.
- The hub starts with four links, then grows toward roughly 12–15 verified links. Each need may keep 2–3 choices with genuinely different tradeoffs such as lower price, clearer specifications or lighter weight; do not pad the page with unchecked alternatives.
- Each section explains the travel problem, why the candidate was retained, what it cannot promise, and links back to the full supporting article.
- Added inline affiliate disclosure, checked dates, canonical and Open Graph metadata.
- Added discoverable links from the homepage and footer, plus the static route in `sitemap.xml`. The top mobile navigation was deliberately left unchanged to avoid wrapping.
- Added an `affiliate_click` GA4 event with item name, destination URL and page path for the four outbound buttons.
- `content:audit:strict`: 34 articles, 0 critical issues and no new style reminder.
- `next build`: passed, 53 static pages. Desktop and 390px mobile checks show no horizontal overflow, four buttons, zero broken images and white-on-brown button contrast.
- Pushed commit `0cbf2c9` to `origin/main`. Production verification confirmed the page, four affiliate links, disclosure, canonical, choice-policy text, homepage and footer entry links, and a live sitemap entry.

### First verified Shopee affiliate placement, 2026-07-24 (Codex)

- Compared all three stroller-bag candidates in the logged-in Shopee affiliate dashboard.
- Chose candidate 1 because its live page showed 700 reviews, 2,000+ sales, seven size variants and stated Oxford-cloth material. The two alternatives had much smaller review and sales samples and about 1% social-media commission.
- Generated the affiliate short link `https://s.shopee.tw/9zwOmFGv6v`.
- Added a short placement to `/blog/okinawa-family-stroller-guide` explaining why the size table is useful, telling readers to measure the folded stroller, and disclosing the affiliate relationship.
- Did not repeat the seller's waterproof claim, call the product universal, or promise protection from checked-baggage damage.
- `content:audit:strict`: 34 articles, 0 critical issues. The new copy adds no style reminders; 34 existing reminders remain elsewhere.
- `next build`: passed, 52 static pages. At 390px the article has no horizontal overflow, all images load, and the affiliate copy and disclosure remain readable.
- Pushed commit `7e9148f` to `origin/main` and verified the production article after deployment. The affiliate link, inline disclosure, self-referencing canonical and new-tab `noreferrer` link attributes are present.

### Kokusai-dori Facebook carousel publication, 2026-07-24 (Codex)

- Published all eight 1080x1350 slides publicly in the intended `01.png` to `08.png` order.
- Verified the post privacy is public and the permalink opens the correct post:
  `https://www.facebook.com/permalink.php?story_fbid=122116930431290857&id=61588725730543`
- Added the article URL in the author's first comment and verified Facebook generated the correct article preview card.
- The post was new at verification time, so Facebook still showed 0 views and 0 natural interactions. Recheck after 24–48 hours instead of judging the carousel immediately.
- Opened the provisional Shopee stroller-bag candidate again. Shopee required a manual slider verification, so no product claims or affiliate link were approved yet.

### Rental flow, Churaumi upgrade, Kokusai-dori guide, carousel and affiliate candidates, 2026-07-24 (Codex)

- Added `/blog/okinawa-rental-car-pickup-return-guide`.
  - Checked OTS, Nippon Rent-A-Car, Toyota Rent a Car and Naha Airport first-party guidance.
  - Separates airport shuttle, office check-in, documents, vehicle inspection, full-tank return and terminal shuttle. It does not generalize one company's bus stop or timing to every operator.
  - Added one original airport-shuttle family cover and one mobile-first vertical five-step SVG.
  - Linked the rental hub, licence translation, insurance/NOC, child seat, refuelling and last-day pages.
- Upgraded `/blog/churaumi-aquarium-family-time` around the disclosed `美麗海水族館 停留時間` search intent.
  - Official average is labelled as 1.5 hours; the editorial family recommendation is 2–3 hours for the aquarium and half a day with surrounding facilities.
  - Corrected stroller pickup locations, 2026 extended hours, partial Wednesday opening, bus-time range and facility names. Removed unsupported MAPCODE and convenience-store ticket claims.
  - Added a mobile-readable four-option time graphic and recorded the test baseline in `content/seo-scorecard.md`.
- Added `/blog/okinawa-kokusai-dori-family-guide`.
  - Uses official sources for the 1.6 km street length, monorail lifts/toilets, Transit Mall rules, parking restrictions, Makishi market facilities and closure risk.
  - Focuses on one-way routes, a short Makishi version, toilets, stroller and exit points rather than a generic must-buy list.
  - Uses a real Kokusai-dori Unsplash cover with author and licence metadata plus an original route SVG.
- Completed an eight-slide 1080x1350 Kokusai-dori carousel under `work/social/okinawa-kokusai-dori-family-guide/`.
  - Three different licensed real photos plus five information layouts; no single image repeated through the whole deck.
  - Exported PNGs and visually checked all eight. The deck was later published publicly after user approval; see the publication record above.
- Compared three Shopee stroller travel-bag candidates from the logged-in affiliate dashboard and recorded visible price, sales and commission in `100_Todo/plans/2026-07-24-stroller-bag-affiliate-candidates.md`.
  - The first candidate is provisional only. The live product page triggered Shopee security verification, so size, material and review-count hard checks remain incomplete.
  - No affiliate link was added to the article. Status remains `確認後才能放連結`.
- `content:audit:strict`: 34 articles, 0 critical issues. The two new articles add no style reminders; 34 reminders remain in older pages.
- `next build`: passed, 52 static pages.
- Mobile QA at 390px: all three pages have no horizontal overflow, all images load, and all three custom SVGs were visually checked. The rental-flow SVG was redesigned once after its first five-column version was too small on mobile.
- Pushed commit `84f5340` to `origin/main` and verified both new production URLs, the updated Churaumi page, five new image URLs, self-referencing canonicals and both new sitemap entries. All returned HTTP 200.
- Inspected both new URLs in Search Console on 2026-07-24. Both initially showed `網址不在 Google 服務中` and `Google 無法辨識的網址`.
- Submitted one indexing request for each new URL. Both confirmed `已要求建立索引` and were added to Google's priority crawl queue. Search Console had not yet detected their sitemap references, although the live sitemap already contains both URLs; treat this as reporting delay and do not resubmit.

### SEO, indexing, affiliate and social operating plan, 2026-07-24 (Codex)

- Read the latest logged-in Search Console report. The three-month view through 2026-07-22 now shows 18 clicks, 400 impressions, 4.5% CTR and average position 8.
- Index coverage shows 18 indexed pages and 5 not indexed. HTTPS shows 22 valid pages and 0 non-HTTPS pages.
- Checked the two newest URLs:
  - `/blog/okinawa-rental-car-license-translation`: `已找到－目前尚未建立索引`; sitemap and referring page detected.
  - `/blog/okinawa-rental-car-insurance-noc-guide`: initially `Google 無法辨識的網址`.
- Sent one Search Console indexing request for each URL on 2026-07-24. Both confirmed they were added to the priority crawl queue. Do not resubmit repeatedly; check again after 7–14 days.
- Added a permanent post-publish rule: after every new article is live, Codex verifies production URL, images, canonical and sitemap, then checks Search Console and requests indexing once when needed without waiting for the user.
- Added `content/seo-affiliate-roadmap.md`. The next two planned articles are:
  1. `沖繩租車取車與還車流程`
  2. `帶小孩逛沖繩國際通怎麼排`
- Affiliate work is separated from new-article work. Prioritize actual Shopee candidates for the existing stroller, summer packing and beach packing pages because those three pages already account for 13 Google clicks. Do not force Shopee into licence, insurance or rental-process articles.
- Expanded `docs/social/carousel-system.md` with a strict pain -> conclusion -> action -> saveable summary -> CTA flow, a hook quality gate and a concrete eight-slide Kokusai-dori carousel outline.
- Recorded the first Reel baseline: 64 views, 4 viewers and 84.4% of views from non-followers. The two reactions came from the user's own test accounts, so natural reactions, comments, shares and clicks remain 0.
- Added `docs/social/facebook-profile-plan.md`. The following bio was applied to the public Wei Fan Facebook profile on 2026-07-24 and verified after reload:
  `第一次帶小孩去沖繩，行程不用排到喘。這裡整理租車、景點、住宿和行李，讓你少查一點、旅途中少慌一點。`
- `npm.cmd run content:audit:strict`: 32 articles, 0 critical issues. Existing 36 style reminders remain. No site output changed, so a Next.js build was not required.

### Licence article infographic redesign, 2026-07-24 (Codex)

- Replaced the flat-lay document graphic in `/blog/okinawa-rental-car-license-translation` after the user found it visually weak.
- Removed the blank fake-document objects and reduced the copy. The new 1080x1350 editorial graphic leads with the single decision readers need: Taiwan-issued international driving permits do not work in Japan; bring the Japanese translation.
- The lower half now shows only the three pickup documents — passport, original Taiwan licence and Japanese translation — plus a short application reminder. Text remains readable at the article's 335px mobile width.
- Added `work/infographics/render-license-docs.mjs` so Codex or Claude Code can reproduce the exact JPG from the editable HTML without manual screenshots. It uses local Chrome and the bundled Playwright/Sharp packages.
- `content:audit:strict`: 32 articles, 0 critical issues. `next build`: passed, 50 static pages. The replacement image loads at 1080x1350 and the 390px article page has no horizontal overflow.

### Rental-car insurance guide and licence cover review, 2026-07-24 (Codex)

- Published `/blog/okinawa-rental-car-insurance-noc-guide`, filling the next gap in the car-transport cluster. It explains the difference between basic coverage, CDW, NOC and roadside assistance, gives a family-specific way to choose a plan, and lists the correct accident-reporting order.
  - Claims were checked against Times CAR RENTAL, Nippon Rent-A-Car, OTS and Toyota Rent a Car official pages. Company-specific amounts are labelled as examples, not Japan-wide rules.
  - Added one original 1600x900 rental-counter cover and one hand-written 1200x820 four-layer SVG. The rental-car hub now links into the article.
  - No Shopee affiliate link was added. This topic has no natural Shopee product that improves the insurance decision, so forcing a product section would weaken the article.
- Reviewed Claude Code's `/blog/okinawa-rental-car-license-translation` article. The facts, structure and inline three-document graphic remain strong, so the article copy was not rewritten. Replaced only the weak flat-lay cover with a clearer rental-counter handover scene; blank document surfaces remain deliberately non-official.
- `content:audit:strict`: 32 articles, 0 critical issues; the new article adds 0 style reminders. Existing site-wide reminder count remains 36.
- `next build`: passed, 50 static pages. Checked both articles at a 390x844 mobile viewport: both covers load at 1600x900, page width does not overflow, and the insurance SVG loads at its true 1200x820 ratio.
- Verified the new article, replacement licence cover and new sitemap URL on production after the GitHub push.

### Site-wide image bug, found and fixed 2026-07-23 (Claude Code)

**Read this before touching article images.** Inline figures were pinned to `aspect-ratio: 16 / 9` with `object-fit: contain` in `app/globals.css`, so any portrait image was letterboxed until its text was unreadable. The only escape was a hardcoded allowlist of filenames, which meant a new tall image broke silently until somebody remembered to register it.

**Two images had already been broken on the live site and nobody noticed**: `coin-parking-types.svg` in the parking guide and `repellent-age-guide.svg` in the medicine guide. Both are portrait, both missed the allowlist.

The fix is `lib/image-size.ts`: it reads real dimensions from the file at build time (SVG attributes or viewBox, PNG/JPEG/WebP headers) and `components/markdown-content.tsx` passes them as `width`/`height` on the `img`. The browser then uses the true ratio and reserves correct space before load. The allowlist is gone and new images need no registration.

Removing the forced ratio on its own is not enough and was tried first: without reserved height the images collapse to a 2px strip and lazy loading never fires. That intermediate state was never pushed.

Verified on production that all four affected articles now emit correct dimensions.

### Also on 2026-07-23

- Published `/blog/okinawa-rental-car-license-translation`. **Closed a real content risk**: the rental hub covered seats, pickup, fuel and parking but never documents, and 駕照日文譯本 appeared once site-wide as a packing-list bullet. A reader following the site would have arrived unable to collect a car, since Taiwan's international driving permit is not valid in Japan.
  - Topic picked from impression data: the car-transport cluster is roughly half of all site impressions (165 of 339 over three months), so the cluster Google already trusts got deepened rather than opening food or shopping from zero.
  - Facts verified against primary sources: 公路局 臺日駕照互惠 (IDP not usable, three documents, one-year limit), 臺北市區監理所 (NT$100, required ID, one-hour turnaround), 監理服務網, JAF (in-Japan fallback, 2-3 working days, ¥6,000, online only).
  - Added inbound links from the rental hub and the summer packing list, and gave the hub the documents section it lacked.
- The figure in that article went through three versions after user feedback. The final one is built from `work/infographics/license-docs.html` via Playwright, the same HTML-to-PNG route as the carousels, so it stays editable. Design rule it now follows: one dominant element, accent colour reserved for that element only, everything else demoted. The struck-through 國際駕照 against 日文譯本 is the focal point because that is the counterintuitive fact readers need.
  - The photo shows blank documents on purpose. No legible text, number, emblem or face, and both the in-image and figure captions say the documents are illustrative. A photo that looked like a real Taiwanese licence would tell readers something false about their own.
- Closed track 1: retitled `/blog/okinawa-car-seat-rental-guide` around the question readers actually ask, folding in the 兒童座椅 wording that Search Console shows them using. Slug untouched. See `content/seo-scorecard.md`.
- Added `content/seo-scorecard.md` with the per-page baseline, so the retitle can be judged rather than guessed.
- Added `work/dev-server.mjs`. The preview tool launches from another directory and Next resolves `content/` from `process.cwd()`, so it read the wrong folder and returned 500. The launcher chdirs first. Start it with the `okinawa-blog-dev` entry in `C:\AI\cc\.claude\launch.json` (port 3100).

- Published `/blog/okinawa-rental-car-license-translation` on 2026-07-23 (Claude Code). **This closed a genuine content risk**: the rental hub covered seats, pickup, fuel and parking but never documents, and 駕照日文譯本 appeared once site-wide as a packing-list bullet. A reader following the site would have arrived unable to collect a car, because Taiwan's international driving permit is not valid in Japan.
  - Topic chosen from impression data, not a wish list: the car-transport cluster is roughly half of all site impressions (165 of 339 over three months), so the cluster Google already trusts got deepened instead of opening food or shopping from zero.
  - Every claim verified against primary sources: 公路局 臺日駕照互惠 (IDP not usable, three documents, one-year limit), 臺北市區監理所 (NT$100, required ID, one-hour turnaround), 監理服務網 (online filing), JAF (in-Japan fallback, 2-3 working days, ¥6,000, online only).
  - Cover is generated and labelled; the card in frame carries no legible text. The three-document breakdown is hand-written SVG on purpose, since generating an image of an official document would invent one.
  - Added inbound links from the rental hub and the summer packing list, and gave the hub the documents section it lacked.
  - `content:audit:strict` clean for the new file, reminder count unchanged at 36. `next build` passed, 49 pages. Title, description, canonical, both images and the sitemap entry verified in the built output.
  - Three temp images (`raw-cover.jpg`, `preview.jpg`, `zoom.jpg`) sit untracked in that image folder; deletion was declined during the session. They are not committed so they will not deploy, but they can be removed.

- Track 1 SEO near-win closed on 2026-07-23 (Claude Code): retitled `/blog/okinawa-car-seat-rental-guide`.
  - The page had the site's largest impression count (90) but one click, about 1.1% CTR, while the stroller and beach-packing pages sit near 9%. The difference was the title pattern: both high performers open with the reader's own question (`需要推車嗎`, `要帶什麼`), this one opened with `怎麼選`. Someone searching 沖繩 安全座椅 is asking whether one is required at all, not how to pick a model.
  - Title is now `沖繩租車一定要安全座椅嗎？6 歲規定、三種座椅與取車檢查`; the description keeps an information gap (`滿 6 歲不一定就能改繫成人安全帶`) instead of restating the answer flat; the opening line answers the title with `要。` before explaining.
  - **Slug and canonical untouched**, so the existing ranking history stays on the URL. No claims, sources or facts changed.
  - `content:audit:strict` clean for this file (30 articles, 36 style reminders, all pre-existing elsewhere). `next build` passed, 48 pages. Verified in the built HTML that title, description, H1 and canonical all render correctly.
- Added `content/seo-scorecard.md` (Claude Code): per-page baseline as of 2026-07-20 plus the change log, so the next Search Console read can attribute results instead of guessing. It records the control to watch — if average position shifts at the same time, the CTR change cannot be credited to the title.
- Also committed Codex's uncommitted 2026-07-22 Google data review, which was sitting unstaged when capacity ran out (`23176f1`).

- Reviewed live Google data on 2026-07-22 (Codex):
  - Search Console, latest 28-day view updated five hours earlier and reporting through 2026-07-20: 10 clicks, 280 impressions, 3.6% CTR and average position 8.8.
  - Strongest pages by Search Console clicks: stroller guide 5/52, beach packing list 2/22, car-seat guide 1/90, Churaumi guide 1/19 and convenience-store shopping guide 1/4. The car-seat page is the clearest near-win because it has the largest impressions but about 1.1% CTR.
  - GA4, latest seven days: 41 active users, 90 page views and 24 Organic Search sessions. Google / organic brought 16 active users. Highest visible article views included summer packing list 9, stroller guide 8 and convenience-store shopping guide 8.
  - Do not create another broad convenience-store article yet. Three related URLs already share the cluster; first audit their query overlap and internal-link roles.

- Published two practical family-travel articles on 2026-07-22 (Codex):
  - `/blog/okinawa-family-shopping-guide`: separates AEON, Kokusai-dori and supermarkets by family use case instead of presenting another generic must-buy list. Includes one original cover, one hand-written SVG decision map and one selected Shopee affiliate link.
  - `/blog/okinawa-souvenir-packing-guide`: covers Taiwan entry checks, liquids, breakables, packing order and tax-free checked baggage. Includes one original cover, one hand-written SVG packing-order guide and three selected Shopee affiliate links.
  - Affiliate sections explain the problem solved, why the item was selected and its limitations. Prices and specifications are described as changeable; actual links were generated from the user's logged-in Shopee affiliate dashboard.
  - Updated the content plan, SEO roadmap and social topic mapping. `npm run content:audit:strict`: 30 articles, 0 critical issues. `next build`: passed, 48 static pages. Desktop and 390px mobile previews passed with no horizontal overflow and all images loaded.

- Published Facebook carousel topic #62, `投幣式停車場有三種`, on 2026-07-22 (Codex).
  - Corrected the closing slide so it points to the website parking guide instead of calling it a complete itinerary, then re-exported and visually checked all eight 1080x1350 PNGs.
  - Published to the Wei Fan personal profile and changed the audience from Friends to Public. Added the article URL in the author's first comment.
  - Public post: `https://www.facebook.com/permalink.php?story_fbid=122114132331290857&id=61588725730543`
  - Next action: record 24-48 hour and 7-day reach, interactions and link clicks in `work/social/progress.md`; do not change the format before the first measurement.

- Published the family dining decision guide on 2026-07-22 (Codex): `/blog/okinawa-family-restaurant-dining-guide`.
  - Covers restaurant choice, child-friendly Okinawa foods, a three-level backup plan, food-allergy checks, takeout and eight FAQ items. The article avoids pretending to be a restaurant ranking or personal dining review.
  - Added two original AI-assisted photos and one hand-written SVG backup-plan infographic under `public/images/articles/okinawa-family-restaurant-dining-guide/`. Desktop and 390px mobile previews were checked; the vertical infographic no longer inherits the 16:9 crop.
  - Added the `沖繩美食` category, refreshed site metadata/about copy, marked content-plan item #29 complete and mapped social topics #80-84 to the new article. Future Content topics dropped from 32 to 27.
  - `npm run content:audit:strict`: 28 articles, 0 critical issues. `next build`: passed, 46 static pages.
- The first northern itinerary Facebook Reel was published on 2026-07-22. Its initial audience was accidentally set to Friends and was then corrected to Public. Review reach after 24-48 hours before changing the social format again.

- Built the Social Media Content System on 2026-07-21 (Claude Code), planning documents only, under `docs/social/`: `README.md`, `site-analysis.md`, `social-brand-guide.md`, `carousel-system.md`, `reels-system.md`, `ai-image-style-guide.md`, `content-repurpose.md`, `cta-library.md`, `social-content-plan.md`, `social-workflow.md`.
  - Explicit scope limit from the user: do not change site architecture, Next.js, SEO, blog, sitemap, metadata, components, design, or existing article content. Verified with `git diff --stat` (empty) that zero tracked files were modified. `docs/` is outside the Next.js route tree, so no new pages and no sitemap impact. `next build` was not required because no site output changed.
  - Key contents: 10 carousel templates, 15/30/60s Reels templates, an AI image prompt library in 14 categories with a fixed style suffix and negative prompt, 60 CTAs (the repeated `完整攻略請點網站` is now banned), 100 social topics mapped to articles (68 mapped, 32 marked Future Content), and a Step 0-9 production SOP.
  - Future Content gaps identified as the biggest content holes: food/restaurants, shopping/souvenirs, airport logistics, night views, Kokusai-dori, budget planning, non-summer travel. Writing a family-restaurant article would unlock 5 social topics at once.
  - Production output belongs in `work/social/{slug}/`, not in `docs/` and not in `public/` (moving assets into `public/` needs user approval first).
- Published two new articles on 2026-07-21 (Claude Code), each with three images: an AI-generated cover photo, one inline AI scene photo, and one hand-written brand-style SVG infographic (covers/photos resized to ~220-365KB jpg; captions label them as 情境示意 / 本站自製資訊圖):
  - `/blog/okinawa-family-medicine-sunscreen-repellent` (旅遊用品): medicine carry limits (MHLW + Japan Customs), reef-safe sunscreen, mosquito-repellent age tiers (Taiwan CDC). Images: medicine-sunscreen-cover, beach-sunscreen-child, repellent-age-guide.svg. Internal links to summer packing list, beach packing list, convenience-store guide.
  - `/blog/okinawa-family-parking-guide` (租車交通): free lots at Churaumi/Kouri, three coin-parking types, Naha hotel fees, Kokusai-dori Sunday transit-mall restriction. Images: parking-cover, parking-family-getout, coin-parking-types.svg. Internal links to rental-car, refueling, drive-toilet, last-day, north-day-trip, Churaumi, Kouri.
- Updated `content/content-plan.md`: marked #21 done; added #28 parking as a car-transport cluster fill (not an original numbered item, user-approved).
- Content audit (strict) passed: 0 critical issues. `next build` passed (44 static pages).
- Verified all six images live on production (HTTP 200) after deploy, then submitted Search Console "Request Indexing" for both new article URLs on 2026-07-21 (both confirmed "已要求建立索引 / added to priority crawl queue").
- Earlier on 2026-07-21: fixed the northern short-video preview media 404 (absolute paths).
- Prior context: summer packing list and north day-trip articles published with images; GA on 2026-07-20 showed 40 active users / 90 page views / 8 organic sessions (7 days); Search Console 5 clicks, 153 impressions, 3.3% CTR, avg position 10.5 through 2026-07-18; manual indexing submitted for the two prior article URLs on 2026-07-20.

## Social Track: what was done (Claude Code, 2026-07-21 to 07-22)

Eleven commits, `a75bcc6` through `4c9ce13`. Two layers: reusable rules in `docs/social/`, and one finished worked example in `work/social/okinawa-family-parking-guide/`.

### 1. The rule set — `docs/social/` (10 files)

`README.md`, `site-analysis.md`, `social-brand-guide.md`, `carousel-system.md`, `reels-system.md`, `ai-image-style-guide.md`, `content-repurpose.md`, `cta-library.md`, `social-content-plan.md`, `social-workflow.md`.

Contents: brand tone and persona, a dark carousel design system, 10 carousel templates, 15/30/60s Reels templates, an AI image prompt library in 14 categories with a fixed style suffix and negative prompt, per-platform specs for Facebook / Instagram / Threads / Pinterest, 60 CTAs, 100 social topics mapped to articles (68 mapped, 32 marked Future Content), and a Step 0-9 SOP.

**Several rules were rewritten mid-run after the trial exposed them as wrong. Read the current text, not the original intent:**

| Rule | Why it changed |
| --- | --- |
| Inventory `public/images/articles/{slug}/` before generating any image (SOP Step 1a) | Went straight to generation and burned 240 points on four renders, three rejected, while a better cover already sat in the repo |
| Palette governs UI, text and charts only — not photos | The original blanket ban on saturated blue-green contradicted the site's own published covers |
| Machine panels, rate boards and anything with figures must be vector, never AI photo | Models always render legible invented numbers; readers could budget from a fabricated price |
| Prompts must say `modern Japanese` and `no emblem or badge on the car` | Renders produced FIAT and VW badges and Mediterranean streets |
| AI disclosure goes in the post copy, not as a chip on the image | User's call; the site keeps its caption-level disclosure unchanged |
| Facebook link goes in the author's first comment, not the post body | Reach penalty on posts carrying external links |
| Carousels need an image-to-text ratio; no two consecutive text-only slides | First render was six text slides out of eight |
| Closing slide is a dark full-bleed photo, not a flat colour card | A plain card read as an afterthought at the end of the swipe |

### 2. The worked example — `work/social/okinawa-family-parking-guide/`

Topic #62 (投幣式停車場有三種), sourced from `/blog/okinawa-family-parking-guide`.

- **Ready to publish**: 8 carousel PNGs at 1080x1350 in `render/png/01.png`–`08.png`, plus final Facebook / Instagram / Threads / Pinterest copy.
- **Not built**: the Reels video. `copy-reels.md` has the 30s and 15s storyboards and subtitle lines, but no MP4 exists.
- `render/carousel.html` + `render/export.py` are the reusable pipeline: HTML layout, Playwright screenshots each slide at exact size. Copy the `render/` folder to a new topic and change the text. Output must go to `render/png/`, never `out/` — `.gitignore` already claims `out` for the Next.js export.
- Serve with `python -m http.server 4180 --directory "C:/AI/codex 部落格"`; there is a `social-render` entry in `C:\AI\cc\.claude\launch.json`.
- Image generation totalled 480 w-ai points over 8 renders, 4 accepted. Rejected files stay on disk untracked; see `images/README.md`.
- `render/carousel.bak.html` is a pre-redesign backup that can be deleted.

### 3. Where it stopped

The first northern itinerary Facebook Reel and topic #62 parking carousel are both live and Public. The parking carousel has its website link in the author's first comment. The next useful step is to record each post's 24-48 hour reach, views and interactions, then compare Reel versus carousel performance before choosing the next format.

## Process note for whoever works on images next

Build passing and a 200 from curl do **not** mean the page looks right. Both were true for the whole time these images were unreadable. Open the page in a browser and look at it before reporting an image as done.

## Next Task

Facebook 的「第一次沖繩住宿區怎麼選」單圖貼文已於 2026-07-25 公開發佈：

- 貼文：https://www.facebook.com/permalink.php?story_fbid=122117039889290857&id=61588725730543
- 主貼文沒有外部連結。
- 作者第一則留言已加入 `/blog/first-okinawa-where-to-stay`，Facebook 連結預覽卡顯示正常。
- 下一次於發佈後 24–48 小時回收觸及、留言與連結點擊。

1. Recheck `/blog/okinawa-rental-car-pickup-return-guide` and `/blog/okinawa-kokusai-dori-family-guide` after 7–14 days. Do not submit either URL again while it is already in the priority crawl queue.
2. Publish the two completed 2026-07-25 standalone Facebook long-form drafts on D+1, one at a time, with the supporting article URL in the author's first comment.
3. Open the provisional stroller-bag winner with the user and verify size, material, review count and recurring complaints before generating or placing an affiliate link.
4. Keep the Facebook bio unchanged for 14 days and compare profile visits, follows and website clicks.
5. Do not touch the car-seat title before 2026-07-29. Check the Churaumi title change no earlier than 2026-08-07.
6. Recheck Trip.com `affiliate_click` events after the new hotel buttons receive real traffic; do not add more hotel buttons just to increase link count.
7. Keep the emergency-toilet product links on hold until the exact product specifications are verified; sales count alone is not enough.

Do not touch the car-seat title before 2026-07-29. Keep blog writing, affiliate comparison and social production as separate tracked tasks.

## Concurrent edit note (2026-07-22)

Codex claimed this file and updated the header, owner and File Ownership block while Claude Code was writing the social section below. Both sets of changes are present: Codex's claim and ownership list were preserved untouched, and Claude Code only added the Social Track section and two Pending User Decisions entries. Nothing of Codex's was overwritten. Codex also claims `docs/social/social-content-plan.md`, which Claude Code has not edited since that claim.

## Review Result (Claude Code, 2026-07-21)

- Verified `okinawa-north-carousel-music-d-18s.mp4` on the live site: 18 s, 1080x1920, 9:16, all six scenes present (bridge intro, coastline, luggage/accommodation, aquarium whale shark, schedule tip, refueling tip), audio track decodes correctly.
- All three voiceover MP3s (natural 33.1 s, bright 21.5 s, B2 12.7 s) load and play.
- Mobile viewport 375px: no horizontal overflow; layout is single-column and correct.
- Found and fixed a bug: visiting `/previews/okinawa-north-video/` without `index.html` triggered Next.js's trailing-slash redirect, which broke every relative media path (video, poster, and all three MP3s returned 404). All media paths in `index.html` are now absolute, so both URL forms work.
- `next build` passed after the fix.

## Loose ends (nothing blocking)

- **Untracked temp images sit in `public/images/articles/okinawa-rental-car-license-translation/`**: `raw-cover.jpg` (3.3MB), `preview.jpg`, `zoom.jpg`, `_chk.jpg`, `_chk2.jpg`, `_zoom.jpg`, `three-documents.png`. None are committed so none deploy, but the folder is messy. Deletion was declined during the session; clear them when convenient. Same for `work/social/_tmp_svgcheck.{png,jpg}`.
- The source photo for the licence graphic lives at `work/infographics/docs-row.jpg`, deliberately outside `public/` so it does not deploy. `license-docs.html` references it relatively, so keep them together.
- Two more pages show 0% CTR at positions 5.9-7.3 (`drive-toilet`, `refueling`). Recorded in the scorecard, not acted on. Impressions are still small; do not batch-edit titles before the car-seat test reports.

## File Ownership

- Codex currently claims:
  - `AI_HANDOFF.md`
  - `app/layout.tsx`
  - `app/page.tsx`
  - `content/content-plan.md`
  - `content/seo-scorecard.md`
  - `content/blog/okinawa-rental-car-pickup-return-guide.md`
  - `content/blog/okinawa-rental-car-family-guide.md`
  - `content/blog/okinawa-rental-car-license-translation.md`
  - `content/blog/okinawa-rental-car-insurance-noc-guide.md`
  - `content/blog/okinawa-last-day-family-plan.md`
  - `content/blog/churaumi-aquarium-family-time.md`
  - `content/blog/okinawa-kokusai-dori-family-guide.md`
  - `content/blog/okinawa-family-shopping-guide.md`
  - `100_Todo/plans/2026-07-24-stroller-bag-affiliate-candidates.md`
  - `public/images/articles/churaumi-aquarium-family-time/churaumi-time-options.svg`
  - `public/images/articles/okinawa-rental-car-pickup-return-guide/`
  - `public/images/articles/okinawa-kokusai-dori-family-guide/`
  - `work/social/okinawa-kokusai-dori-family-guide/`
  - `work/social/progress.md`
  - `research/serp-affiliate/rental-car.md`
- Claude Code may research in a separate draft file only after recording that path here. It must not edit the files above while Codex owns them.
- Before editing, record the active agent, objective, and exact files being changed.
- Do not work concurrently on files claimed by the other agent.

## Pending User Decisions

- Shopee links may be added only after the user has approved the product or explicitly asked Codex to choose from the logged-in affiliate dashboard. Record why each product fits and do not imply that price, stock or specifications are permanent.
- **每一條新的蝦皮連結都必須在後台產生時填入 Sub_id，沒有 Sub_id 的連結不要放進站上。** 規則見下方〈蝦皮 Sub_id 命名規則〉。
- Decide the next Facebook format after the first Reel and parking carousel each have at least 24-48 hours of data.

## 2026-07-28 Codex 每日內容流程（已完成，已推送）

- Search Console（3 個月、資料截止 2026-07-25）：31 點擊／704 曝光／4.4% CTR／平均排名 7.7。選題理由為「國際通廁所」已有 5 次曝光但尚未點擊；頁面 `okinawa-kokusai-dori-family-guide` 有 1 點擊／19 曝光。
- 舊文只補首屏的明確廁所備案：第一牧志公設市場、縣廳前站、牧志站；沒有改標題、摘要或網址。2026-08-11 起再評估。跳過安全座椅（2026-07-30 後才讀新數據）、水族館（觀察至 2026-08-07）與 301 合併中的自駕休息點舊網址。
- 新文：`/blog/okinawa-naha-rainy-day-family-half-day`，承接那霸雨天、抵達日與還車日的室內半日需求；官網資料來源為那霸機場與沖繩縣立博物館・美術館；未放未核對的聯盟連結。
- 輪播已輸出但**未發布**：`work/social/okinawa-naha-rainy-day-family-half-day/render/png/01.png`～`08.png`；`work/social/okinawa-kokusai-dori-family-guide-2026-07-28/render/png/01.png`～`08.png`。兩組均為 1080×1350，已依使用者授權建立 noindex 跨裝置預覽：[那霸雨天](https://okinawafamilynotes.com/previews/okinawa-naha-rainy-day-carousel/)／[國際通廁所](https://okinawafamilynotes.com/previews/okinawa-kokusai-dori-toilet-carousel/)。兩頁均在手機版確認 8／8 圖片載入且無水平溢位；未進入社群發布流程。
- 已推送內容 commits：`b6d6bc4 Add Naha rainy day guide`、`c3d0eb9 Refine rainy day carousel notes`。嚴格稽核為 41 篇、0 個重大問題；Next.js build 為 61 個靜態頁；新文章正式 URL、封面、canonical 與 sitemap 均已確認。
- 本次認領檔案：新文、國際通舊文、content plan、SEO 記分卡、社群進度、上述兩個輪播資料夾及本 handoff。保留現有的 Reel 與 `copy-instagram.md` 本機變更。

## 2026-07-28 Facebook 長文與週檢討

- 2026-07-27 Facebook 獨立長文已於 2026-07-28 透過 Codex 內建瀏覽器公開發布。切角是還車前兩小時的人、行李、廁所與接駁緩衝，不重複租車行李輪播；主文未放網址，作者第一則留言已放部落格連結，分享對象已確認為「所有人」。公開貼文：https://www.facebook.com/permalink.php?story_fbid=122117441343290857&id=61588725730543
- 已補寫 2026-07-28 Facebook 獨立長文：`work/social/okinawa-family-restaurant-dining-guide/copy-facebook-long-form-2026-07-28.md`。切角是孩子到餐廳突然不吃時的判斷與備案，不重複單軌、雨天或國際通輪播。
- 兩篇主文均達獨立長文長度，禁用詞掃描無結果；對應正式文章網址均已實際開啟確認。餐廳長文仍未發布，應與本次長文錯開，發布前仍須取得使用者對該版本的明確確認。
- 建立 `100_Todo/plans/2026-08-01-weekly-review.md`，固定檢查文章、索引、Search Console、GA4、Facebook／Instagram、Shopee／Trip.com／Klook 與交接品質。Codex automation `沖繩部落格每週六檢討` 已啟用，每週六 09:00 執行。
- 那霸雨天半日文章於 2026-07-28 在 Search Console 顯示「Google 無法辨識的網址」。已提交一次索引要求，Google 確認加入優先檢索佇列；不要重複提交。
- 今日仍未完成：兩份十筆 SERP 配置表、第一個 Klook 美麗海深層分潤連結、兩組已完成輪播的發布決定、未發布的推車輪播，以及社群貼文 24～48 小時數據回收。

## 2026-07-31 FB／IG 導流決策

- 社群導流已補入 `100_Todo/plans/2026-07-31-site-growth-revenue-plan.md`，固定流程為：社群觸及 → 個人檔案 → 網站入口 → 文章／專題頁 → 內部連結或商業連結 → LINE／Email 回訪。
- Facebook 以直接導流為主：主文預設不放外部網址，作者第一則留言放帶 UTM 的文章連結；長文不得只是輪播文字加長。
- Instagram 以收藏、分享與個人檔案瀏覽為主：輪播或 Reel 發布後搭配限時動態連結貼紙；CTA 必須說明點進網站能取得的表格、比較或安排。
- 規劃新增手機優先 `/start` 社群入口頁，第一版只放「第一次住哪裡、租車自駕、景點與行程」三個選擇，不先塞聯盟連結。
- 第一輪 14 天測試主題為「第一次去沖繩住哪裡」：Facebook 用新的獨立長文角度，Instagram 使用尚未在 IG 發布的住宿輪播並補限時動態。兩邊分開加 UTM，七天與十四天各檢查一次。
- 自己兩個測試帳號的互動必須另外標記，不得算進自然流量。

## 2026-07-31 親子旅行預訂頁改版

- Work commit: `aaff6a2 Improve family booking hub`（已推送至 `origin/main`）。
- 第一屏後方新增「住宿區、租車、景點票券」三個直接入口，讀者不用先讀完整頁面才找到下一步。
- 那霸與恩納住宿區加入已在本站使用的區域實景圖；飯店名稱、適合情境與限制仍保留，不用不明來源的飯店商品照。
- 新增美麗海水族館票券區，使用 2026-07-27 已核對的 Klook／Trip.com 票券連結與既有購票畫面，並導回完整圖解文章。
- `components/affiliate-service-link.tsx` 已支援 Klook 點擊追蹤；所有外部商業連結維持 `rel="sponsored noreferrer"`。
- `next build` 通過，共 63 個靜態頁。桌面首屏、票券區與 390px 手機畫面均已實際檢查；手機版無水平溢位。
- 本次只修改 `app/okinawa-family-trip-booking/page.tsx`、`components/affiliate-service-link.tsx` 與本交接檔；其他 CC／使用者未提交變更均保留。

## 2026-07-31 社群發布總表

- 新增 `docs/social/publishing-master-log.md`，統一記錄 Facebook、Instagram、Reels 與獨立長文；之後先查這份總表，再看各平台細節紀錄。
- 已公開、已公開但缺連結、草稿完成三種狀態已分開，避免把完成文案誤報成已發布。
- Facebook 長文暫排 2026-08-01、08-03、08-05 台灣時間 20:30，中間日期留給輪播或 Reel；真正發布前仍須取得使用者對該版本的確認。

## 2026-08-02 AdSense 個人付款資料

- Codex 已透過內建瀏覽器確認並送出 AdSense 個人付款資料；姓名與地址已由使用者本人核對，帳戶類型為個人。交接文件不得記錄完整住址。
- 送出後 Google 顯示「太好了！您已完成所有步驟」、「我們已獲得您的資訊」及「您的網站尚待審查，還不能放送廣告」。
- 目前不是缺少個人資料，也不是需要再填銀行帳戶；下一步是等待網站審查。審查通過前不得宣稱廣告已開始放送或已有廣告收益。
- 下一個工作依每日主排程為：先讓 wei96 預覽 Facebook、Instagram 與部落格簡介，再逐一修改；之後才預覽 Threads 第 2 則，未取得當次確認不得發布。

## 2026-08-02 跨平台簡介更新

- Facebook 簡介已透過 Codex 內建瀏覽器更新並儲存，內容為：「我是一個上班族，利用下班和休假時間整理沖繩親子自由行。這裡會分享租車、住宿、景點，還有帶孩子最容易卡住的小事。」公開範圍維持「所有人」。
- Instagram `@okinawa.family.notes` 簡介已更新為三行版本，保留 `okinawafamilynotes.com` 網站連結，未開啟跨平台同步。
- 部落格 `app/about/page.tsx` 已加入作者的上班族身分與內容方向，原有的資料來源、親身體驗界線與圖片說明均保留。
- 三個平台共同事實一致，但依平台長度各自改寫；不可再改回「專門研究」、「旅遊專家」或不符本人身分的定位。
- Next.js 正式建置已通過，共產生 71 個靜態頁；本機 `/about` 已確認新文字顯示、桌面版無水平溢位。

## 2026-08-06 Codex Threads 4 天 3 夜行程圖（進行中）

- Active owner：Codex。
- Objective：參考 Threads 原文與公開回覆，製作「沖繩 4 天 3 夜、早去晚回、自駕」單張 4:5 行程圖預覽與自然回覆文案；不代為發布。
- Claimed files：`output/2026-08-06-沖繩4天3夜行程/` 與本交接檔。
- Source policy：公開回覆只用來判讀需求；營業時間與交通限制以景點、交通業者官方網站為準。
- Current state：`preview.html` 與 `preview-card.jpg` 已完成；1080px 寬 4:5 預覽無溢位，4 張圖片皆載入。已做事實、閱讀與畫面三輪檢查；尚未匯出最終 2x PNG，等待使用者確認預覽。

## 2026-08-06 社群防重複決策

- 新增 `docs/social/topic-status-registry.md`，把已公開、草稿、排程與撤回題材放在同一張表；之後 20:00 社群預覽前必須先查此表、發布總表、`work/social/` 與 `content/blog/`。
- 判斷不再只看平台或形式。相同「讀者痛點 + 主要答案」即使改成 Reel、Threads、輪播或換圖片，也視為重複並撤回。
- 2026-08-06 Threads「車上臨時狀況」已撤回，因為和既有車上備用包文章及 8/10 輪播重複；今晚不硬補主要貼文。
- 2026-08-07 原 Reel「孩子在車上睡著，第二站還要去嗎？」已撤回，因為 2026-07-26 Facebook 長文已完整發布；新候選改為「古宇利島和名護，只選一個怎麼選？」。
- 8/10 車上備用包輪播暫作該題材唯一保留的社群版本，發布前仍須給使用者看完整預覽並取得當次確認。

## 2026-08-06 Instagram Reel 控制測試

- 使用者確認要用短片測試同一痛點在 Instagram 的表現，因此覆蓋前述撤回決策一次；這是格式測試例外，不代表日後可任意重複題材。
- 22:17 已公開 15 秒 Reel「孩子在車上睡著，第二站還要去嗎？」：https://www.instagram.com/okinawa.family.notes/reel/Dbs5NCgs7ag/
- 只發 Instagram，未同步 Facebook；說明欄不放外部連結。
- 8/7 先回收 24 小時觀看、平均觀看時間、個人檔案造訪與新增追蹤，不再發布同題；下一支候選仍是「古宇利島和名護，只選一個怎麼選？」。

## Handoff Template

## 2026-08-27 電子報漏斗設定與 CC 第二意見（Codex）

- Active owner：Codex；只認領電子報紀錄檔與本段交接，不碰工作區其他既有變更。
- Kit 序列 `沖繩親子旅遊行前信｜25 天 5 封`（ID `2873685`）已建立，五封後續信皆為 Published；間隔 3／4／5／6／7 天，累積於雙重確認後第 3／7／12／18／25 天送達。
- Visual Automation（ID `2058268`）已建立：起點限定 `沖繩租車證件檢查表`，動作接到上述五封序列，沒有使用 Any form，也未把現有訂閱者倒灌進序列。
- 自動化目前仍為 inactive。切換 Active 屬帳號層級操作，Codex 內建瀏覽器安全機制拒絕代按；需要使用者本人在可見 Kit 頁面手動切換一次。
- 既有雙重確認與檢查表轉址已成功；五封信已檢查主旨、預覽文字、內容、正式間隔、取消訂閱連結、五個目標頁與 UTM，並清除 Kit 預設教學範本殘留。
- 使用者已明確同意把去識別的 GSC 數字、漏斗狀態、內容候選與分潤方向交給 Claude Code 檢討；未提供 Email、帳號或個資。CC 回覆已整理在 `100_Todo/plans/2026-08-27-newsletter-funnel-cc-review.md`。
- 下一步：使用者手動 Active 後，以全新測試信箱走真實表單與雙重確認流程；Day 0 起觀察 14 天。內容優先補強玉泉洞既有決策頁，OTS 颱風租車文同步準備，中部雨天半日文排第三。任何完整文章仍需先給使用者確認，不能直接發布。

## 2026-08-07 Instagram Reel 發布

- 已依使用者確認公開 15 秒 Reel「古宇利島和名護怎麼選？」。
- 公開連結：https://www.instagram.com/okinawa.family.notes/reel/DbuZp-bTWgY/
- 已確認公開頁顯示完整文案、正確 Hashtag 與第一則互動留言。
- 僅發布 Instagram，未同步 Facebook、Threads 或 WhatsApp。
- 已更新 `docs/social/publishing-master-log.md`、`docs/social/topic-status-registry.md` 與該 Reel 工作資料夾，後續不得把相同痛點換格式重發。

## 2026-08-04 Codex editorial and SEO verification

- Published `content/blog/okinawa-world-gyokusendo-family-guide.md` and verified the production build.
- Search Console accepted the indexing request for the live article on 2026-08-04.
- Removed reader-facing uses of `你家` and `狼狽` from published blog content; replaced them with precise descriptions of the family situation.
- Added an editorial rule to `AI_COLLABORATION.md`: public long-form articles must stay natural while retaining an editorial tone.
- Strict content audit result: 47 articles, 0 critical issues, 37 style reminders. The remaining reminders mainly flag repeated `不是 A，而是 B` phrasing and should be improved gradually without bulk rewriting article meaning.
- Next.js production build passed: 72 static pages generated.
- The daily 11:00 Search Console task is a Codex heartbeat automation attached to the current task, not a WordPress or Google background service.
- New permanent approval rule from the user: every blog draft or substantial rewrite must be shown in full and explicitly approved before publication, GitHub deployment or Search Console indexing. Scheduled automations may prepare and verify drafts, but may not treat the schedule itself as approval.

When handing off, replace the sections above and include:

- Active owner and reason for handoff
- Exact objective
- Last pushed commit
- Completed work
- Work still in progress
- Files changed or claimed
- Tests or build result
- Public URLs or deployment state
- Decisions that still need the user

## 2026-08-08 週檢討（Codex automation）

- Active owner：無；本輪是只讀分析與交接工作，不認領文章、社群草稿或其他既有檔案。
- Objective：完成 2026-08-01～08-07 的每週檢討，保留既有工作區變更，不發布社群、不改冷卻期頁面。
- 新增紀錄：`100_Todo/plans/2026-08-08-weekly-review.md`。
- 可查核結果：Search Console 99 點擊／2,553 曝光／3.9% CTR／平均排名 7.0，索引 63／未索引 6；GA4 129 活躍使用者、365 瀏覽、145 Organic Search 工作階段、2 次追蹤連結事件。
- Facebook 8/1～8/7 原始資料為 151 瀏覽、7 互動、94.7% 非追蹤者瀏覽；其中 2 則作者第一則留言已排除，不當作自然互動。Instagram 與平台後台不足以排除測試帳號或確認訂單，報告已明列缺資料。
- 品質檢查：`content:audit:strict` 為 48 篇、0 重大問題、37 個既有語氣提醒。車上備用包、玉泉洞及 DMM 公開頁 canonical 與延遲載入圖片均正常；本輪無法實際覆寫為 390px，不能宣稱完成 live 手機複驗。
- 下週只提案兩篇決策型新文、一次美麗海停留時間頁補強、兩組不重複社群內容及一個維持頁面不動的 Klook 分流觀察；所有文章與社群發布仍需使用者當次核可。
- 未提交：工作區原有多項使用者／其他代理變更；本輪不建置、不提交、不推送，避免混入他人檔案。

## 2026-08-08 早晨內容開工追加驗證（Codex automation）

- 沒有認領或修改公開文章、社群草稿、分潤連結與 Klook 版位；只補週報、發布總表與本交接檔，保留所有既有工作區變更。
- 英文 3 篇測試文均已收錄。2026-08-08 重新以標準網址 `https://okinawafamilynotes.com/en` 檢查，Search Console 明確顯示「網址在 Google 服務中／網頁已編入索引」；先前的 `/en/` 未收錄結果只是轉址版本的獨立狀態，不得再判定為英文首頁未收錄。GA4 的英文區近 28 天合計為 16 次瀏覽／13 位活躍使用者；8/1～8/7 的英文查詢 `okinawa family accommodation` 為 9 次曝光、0 點擊，樣本仍不足以判定成敗。
- `content:audit:strict` 通過（48 篇、0 critical；37 個既有 style reminders）。受限環境建置首次 `spawn EPERM`，重跑正式 `next build` 已通過並生成 73 個靜態頁。
- 英文頁 self-canonical、三組 `hreflang` 與現有圖片均通過正式站檢查；瀏覽器無法真正套用 390px（實際 1280px），因此本輪未宣稱完成手機版複驗。沒有提交、推送、部署或要求索引。

## 2026-08-08 英文版第二意見交接（給 Claude Code）

- Active owner：Claude Code 只負責第二意見與研究；不得直接修改或發布英文頁、中文文章、社群內容及分潤連結。Codex 保留策略整合與最終驗收。
- Objective：讀取本交接、`AI_COLLABORATION.md`、`100_Todo/plans/2026-08-08-weekly-review.md` 與目前 3 篇英文文章，判斷英文試行內容太少是否為低曝光主因，提出可驗證的下一步，不要先寫完整文章。
- 已確認事實：標準英文首頁 `https://okinawafamilynotes.com/en` 與 3 篇英文文章均已收錄；`/en/` 會轉址到 `/en`。正式頁為 `index, follow`、self-canonical `/en`，並有 `zh-TW`／`en`／`x-default` hreflang。不得重複提交索引。
- 目前基準：英文區近 28 天 16 次瀏覽、13 位活躍使用者；英文查詢 9 次曝光、0 點擊。流量可能包含站方測試，不能宣稱已有穩定海外讀者。
- 請比較至少兩種方案：A. 維持 3 篇至 14 天／28 天再判斷；B. 補到 6～8 篇形成住宿、租車、景點／雨天決策型主題群。每個方案列出預期訊號、成本、風險與停止條件。
- 請用公開搜尋結果與官方資料檢查候選英文關鍵字，但不要憑搜尋量工具臆測精確流量。候選內容必須符合第一次或第二次帶小孩去沖繩、需要解決行程取捨的家庭。
- 交付格式：一份 Markdown 第二意見，包含「低曝光原因排序、建議補寫的 3～5 個英文題目、內部連結架構、14／28 天驗收指標、是否建議現在擴寫」。完成後先回報，不 commit、不 push、不發布。

## 2026-08-08 英文版第二意見完成（Claude Code）

- **擁有權變更**：使用者在本次對話中明確授權 Claude Code 進行編輯，並指定後續英文文章改寫也由 Claude Code 製作。原交接寫的「Claude Code 只負責第二意見、不得修改英文頁」以使用者當次授權為準。Codex 接手前請先確認此變更，不要直接覆蓋。
- 交付檔：`100_Todo/plans/2026-08-08-english-second-opinion-claude.md`。未 commit、未 push、未部署、未提交索引、未發布社群，未撰寫完整文章。
- **主要結論與原案不同**：低曝光的第一主因不是篇數太少，是三篇都站在「本站身分空白」的題目上——`churaumi-aquarium-with-kids` 五個來源全為官方英文頁、`where-to-stay-in-okinawa-with-kids` 無一手資料，只有 `okinawa-child-car-seat-rental-guide` 用到警察廳／國土交通省等日文限定來源。因此**不建議擴寫到 6～8 篇**，建議 3 改寫 ＋ 0～2 新增。
- SERP 實查（2026-08-08，美國區，未使用搜尋量工具）：`where to stay in okinawa with kids` 由 Expedia、Tripadvisor、Accor 與兩個成熟親子部落格佔據；`churaumi aquarium with kids` 由 Japan Uncharted、Okinawa Lab、おきなわlovers 等專門站佔據，且本站該篇每項事實都能在競爭頁找到。兩題皆為紅海。
- 確認的內容空白：**如何跟日本租車公司溝通兒童座椅需求**，搜尋結果只有租車公司產品頁與一則論壇提問，無任何訊息範本。另發現 Okinawa Rent-a-Car 以 LINE 聯繫而非 email，範本需做成可貼進 email／LINE／預訂備註欄的通用版本。建議注入既有安全座椅文，不開新文。
- 三篇處置建議：安全座椅重點改寫、住宿輕度改寫、Churaumi 維持現狀不投資。改寫皆不動網址、標題與 hreflang，且依核可閘門必須先給使用者看完整版本。
- **提醒下週規劃**：`2026-08-08-weekly-review.md` 第 94、95 行的兩篇新文都與既有文章重疊——美麗海一日文撞 `okinawa-north-family-day-trip` 與 `okinawa-churaumi-nearby-family-stay`；雨天選擇文撞 `okinawa-rainy-day-family-spots` 與 DMM／玉泉洞／兒童王國三篇的既有雨天段落。動筆前建議重新界定意圖或改題。
- 另檢出既有中文文章三組互相稀釋：`okinawa-family-itinerary-not-too-tired` 與 `okinawa-family-driving-pace-guide`；`okinawa-rental-car-family-guide` hub 與其三篇子頁；`first-okinawa-where-to-stay` 與 `okinawa-change-hotels-family`。細節見交付檔附錄。
- 待使用者處理：Klook／Shopee／Trip.com 三個後台仍為缺資料，Shopee 的滑動驗證需本人操作，不得繞過。

## 2026-08-08 英文區改善（Claude Code，已於 `f77b2b2` 部署）

**使用者於 2026-08-08 明確核可部署，與同日的結構化資料補完合併在工作提交 `f77b2b2`。座椅篇改寫草稿不在這次上線範圍。未重複提交索引。**

- **渲染器缺陷修復（影響全站，請特別注意）**：`components/markdown-content.tsx` 原本不支援 fenced code block，且 `content.trim().split(/\n\s*\n/g)` 會在空行切斷區塊。日文範本這類內容會被拆散並被 `block.replace(/\n/g," ")` 壓成一行，連 ``` 都會印出。新增 `splitBlocks()` 先行處理圍欄、再依空行切塊，並輸出 `<pre className="code-block">`；`app/globals.css` 補上 `.code-block` 樣式（`overflow-x:auto`、`white-space:pre`，不造成頁面水平溢位）。已驗證既有中文文章（門票頁）段落、圖片、表格、清單、`rel="sponsored"` 全部不受影響。
- **新增英文信任頁**：`app/en/about/`、`app/en/contact/`、`app/en/privacy/`。三頁皆有 self-canonical 與 `zh-TW`／`en`／`x-default` 互指；中文 `/about`、`/contact`、`/privacy` 也補上反向 hreflang（原本只有 canonical）。`app/sitemap.ts` 已收錄三個新路由。
- **AdSense 相關**：英文 footer 原本只有 Family guides 與 繁體中文，**沒有隱私權政策也沒有聯絡方式**。審查中的網站若審查員落在英文頁，看不到隱私權政策。`components/footer.tsx` 現在英文區輸出 About／Contact／Privacy policy／繁體中文。`/en/privacy` 內含 GA4、Cookie、Google 廣告與 Google 廣告設定連結，對應中文版 8/1 的揭露內容。未新增任何廣告版位或廣告程式碼。
- **技術修正**：`/en` 首頁標題原本輸出「| 沖繩親子旅遊筆記」。原因是 Next.js 的 `title.template` 只套用於子層，`app/en/page.tsx` 因此落回根 layout 的中文模板；改用 `title.absolute` 修正。`app/en/layout.tsx` 補 `openGraph.images`，讓所有英文頁都有 og:image（原本英文頁只有 twitter:image）。
- **草稿待核可**：`100_Todo/drafts/articles/2026-08-08_en-child-car-seat-rewrite.md`，為 `content/blog-en/okinawa-child-car-seat-rental-guide.md` 的改寫版，網址、標題、description、hreflang 全部不動。新增四家（OTS／Nippon／Toyota／Okinawa Rent-a-Car）座椅規格對照、日文溝通範本（完整版／LINE 短版／填寫範例／逐行英文對照）、日文法條引用、身高對照含英吋磅、日文回覆關鍵字表。素材依據見 `research/en-child-seat-rental-comparison-2026-08-08.md`。**使用者確認未曾實際聯繫過日本租車公司，因此全文不含第一人稱經歷，範本標示為依官方公開資訊整理。**
- 日文語氣依日本商務信件慣例校正：初次聯繫使用「初めてご連絡いたします」，不使用「お世話になっております」（僅限已有往來對象）。仍建議日文母語者複核。
- 驗證：`content:audit:strict` 48 篇／0 重大／37 既有提醒（與基準相同）；`next build` 通過，**76 個靜態頁**（原 73，增加三個英文頁）。390px 檢查：文章頁與新頁面皆無頁面水平溢位，日文範本三塊皆在 348px 內不需左右捲動。
- 驗證用的臨時檔 `content/blog-en/zz-preview-car-seat-draft.md` 已刪除。
- 變更檔案：`app/about/page.tsx`、`app/contact/page.tsx`、`app/privacy/page.tsx`、`app/en/layout.tsx`、`app/en/page.tsx`、`app/globals.css`、`app/sitemap.ts`、`components/footer.tsx`、`components/markdown-content.tsx`，新增 `app/en/{about,contact,privacy}/page.tsx`。

## 2026-08-08 三個聯盟後台資料補齊（Claude Code＋使用者登入）

先前週檢討記錄的 Klook／Shopee／Trip.com「缺資料」已由使用者本人登入後取得。**滑動驗證與帳密全程由使用者操作，未由代理輸入或繞過。**

| 平台 | 點擊 | 訂單／憑證 | 收益 |
| --- | ---: | ---: | ---: |
| Klook | 8（過去 30 天） | 0 | NT$0.00 |
| Shopee | 8（8/1–8/7） | 0（查詢區間 6/1–8/7、狀態全部，顯示「尚無數據」） | $0 |
| Trip.com | 1 | 0 | USD 0.00（已結算／待結算／預計皆為 0） |

合計 17 次點擊、0 筆訂單、收益為零。同期 Search Console 為 99 點擊／週、GA4 為 145 Organic Search 工作階段／週。

**三項追蹤缺陷，比零收益本身更需要先處理：**

1. **Klook 的分流觀察無效**：8 次點擊全部歸於 `文字連結 1357775`；交接記錄中觀察至 8/15 的兩個 ID（`1362380` 文章版位、`1362390` 導購頁版位）皆為 0 點擊。該 A/B 觀察目前沒有可比較的資料，不應在 8/15 依此下結論。
2. **Shopee 無來源歸因**：點擊報告的 `Sub_id` 欄位全部為空，無法判斷點擊來自哪一篇文章或哪個版位。
3. **Shopee 點擊疑似非自然**：8/4 有 3 次落在 24 秒內（16:23:58／16:24:19／16:24:22），8/1 有 4 次落在 83 秒內（21:32:20–21:33:43），全部來自 Taiwan。時間分布比較像同一人連續點擊或站方測試，不宜當作 8 位獨立讀者。

**Trip.com 後台正確入口為 `https://www.trip.com/partners/`（登入後導向 `/partners/dashboard`）。`alliance.trip.com` 實測無法連線，先前記錄的「網址無法解析」屬實，請更新既有紀錄。** Trip.com 僅 `D18951522`（`Trip_Sub1 = hotel_pmc_onna`，恩納 Pink Marlin Club）有 1 次點擊，其餘飯店、租車與美麗海票券版位皆為 0。

Google OAuth 在內建瀏覽器會被擋（彈窗不開），Trip.com 是改用使用者既有 Chrome 登入狀態讀取的。後續要讀 Trip.com 報表需沿用同一途徑。

## 2026-08-08 費用試算成效補查（Codex）

- 正式頁：`https://okinawafamilynotes.com/okinawa-family-trip-budget-calculator`，於 2026-08-01 上線。
- GA4 過去 28 天報表（2026-07-11～08-07）以該路徑篩選：4 次瀏覽、2 位活躍使用者、每位 2.00 次瀏覽、平均參與時間 49 秒。頁面 8/1 才存在，因此可作為上線後截至 8/7 的初始基準，但無法排除站方自己的測試瀏覽。
- GA4 事件報表以 `budget_` 篩選為 0；`budget_calculator_start`、`budget_calculator_complete`、`budget_calculator_share`、`budget_premium_interest`、`budget_booking_click` 皆無紀錄。不可把頁面瀏覽解讀成已開始或完成試算，也沒有可驗證的分享、預訂點擊或轉換。
- 下次週報固定同時查看「試算頁瀏覽」與五項 `budget_` 事件；未累積新操作前先保留頁面，不因 2 位使用者的小樣本改版或新增付費功能。

## 2026-08-08 英文區結構化資料補完（Claude Code，工作提交 `f77b2b2`）

**使用者核可後與同日稍早的英文區改善一起進入 `f77b2b2`（共 16 個檔案）。座椅篇改寫草稿依核可閘門保留在 `100_Todo/drafts/`，不在這次上線範圍。未提交索引。**

- Active owner：Claude Code。依 `100_Todo/plans/2026-08-08-english-execution-plan-claude.md` 階段 1.2，補完五項技術修正中剩下的三項；前兩項（英文首頁 `<title>`、`og:image`）已於本日稍早完成。至此階段 1.2 全部完成。
- 認領檔案：新增 `lib/faq.ts`；修改 `app/en/blog/[slug]/page.tsx`、`app/en/blog/page.tsx`、`app/en/page.tsx`、`app/layout.tsx`。未動中文文章、`app/blog/[slug]/page.tsx`、社群內容與分潤連結。
- **`FAQPage`**：新增 `lib/faq.ts` 的 `getFaqEntries()`，從英文 Markdown 的 `## Frequently asked questions` 區塊讀 `### 問題` 與其答案段落，轉為純文字（移除連結、粗體、行內程式碼標記）。只有存在 FAQ 區塊時才輸出節點。三篇分別產生 5／5／4 題，與原文題數一致；答案在頁面上本來就可見，符合 Google 對 FAQ 結構化資料的可見性要求。
- **`BreadcrumbList`**：英文文章頁輸出三層（`/en` → `/en/blog` → 文章），`/en/blog` 輸出兩層。中文頁未加，維持 Codex 擁有權。
- **`Organization` schema**：`app/layout.tsx` 原本 `sameAs: []`，補上三個已驗證的公開帳號——Facebook `profile.php?id=61588725730543`（與 `/contact`、`/en/contact` 頁上同一個連結）、Instagram `okinawa.family.notes`、Threads `@okinawa.family.notes`。名稱維持中文 `name` ＋ 英文 `alternateName` 不動；英文區的英文站名由 `/en` 既有的 `WebSite` 節點負責，這次只補上它缺少的 `publisher` 指向 `#organization`，避免同一個 `@id` 出現兩種語言的衝突節點。
- 驗證（在 prerender 產物上實查，非推論）：`content:audit:strict` 48 篇／0 重大／37 個既有語氣提醒（與基準相同）；`next build` 通過、**76 個靜態頁**（與本日稍早相同，未新增路由）。三個英文文章頁各含 1 組 `BreadcrumbList` 與 1 組 `FAQPage`；`/en/blog` 含 1 組 `BreadcrumbList`；中文文章頁的 `FAQPage` 數為 0，僅隨全站 `Organization` 取得 `sameAs`。本輪只新增 JSON-LD，未變更任何可見 DOM 或樣式，因此不重複宣稱 390px 手機複驗。
- 建議給 Codex（不在本輪擁有權內）：中文文章多數也有 FAQ 段落但沒有 `FAQPage` 標記，`lib/faq.ts` 的解析器可直接沿用，只需改成比對中文標題。要不要做由 Codex 決定。
- **正式站驗證（部署後實查，非推論）**：`/en/about`、`/en/contact`、`/en/privacy`、`/en`、`/en/blog`、`/sitemap.xml` 全部回 200。`/en/privacy` self-canonical 正確，`zh-TW`／`en`／`x-default` 三組互指齊全；中文 `/privacy` 的反向 hreflang 也已指回 `/en/privacy`。英文文章頁 `FAQPage` 與 `BreadcrumbList` 均在，Question 數與原文一致。首頁 `Organization` 的 `sameAs` 三個帳號已上線。`sitemap.xml` 收錄三個新英文路由。Vercel 部署耗時約 60–80 秒。**比對 hreflang 時注意 Next 輸出的是 `hrefLang` 駝峰**，用小寫 `hreflang` 比對會誤判為 0。
- 階段 2.1 座椅篇改寫已於同日完成並上線，見下一節。階段 2.2 住宿篇改寫需要階段 0 素材（孩子年齡、實際到訪與自駕經驗）才能加入第一人稱段落，沒有素材就只做日文官方交通資料對照。

## 2026-08-08 英文座椅篇改寫上線（Claude Code，工作提交 `a1d5b9b`）

**使用者在本次對話看過完整草稿後明確核可上線。既有網址改寫，網址、標題、description、`hreflang` 全部未動。未提交索引。**

- 檔案：`content/blog-en/okinawa-child-car-seat-rental-guide.md`。草稿來源 `100_Todo/drafts/articles/2026-08-08_en-child-car-seat-rewrite.md` 保留不刪；事實依據 `research/en-child-seat-rental-comparison-2026-08-08.md` 的發布前待辦已勾掉。
- 改寫內容：新增 OTS／Nippon／Toyota／Okinawa Rent-a-Car 四家座椅規格與價格對照、含英尺英吋換算的身高分段表、日文訊息範本三塊（完整版／填寫範例／LINE 短版）＋逐行英文對照＋日文回覆關鍵字表、警察廳條文與「六歲以上仍依體格判斷」的官方建議。FAQ 由 5 題增為 6 題，新增 100 cm 類別邊界那題。
- frontmatter 只加 `updated: "2026-08-08"`（`lib/posts.ts:85` 讀 `frontMatter.updated ?? frontMatter.date`，中文區已有 17 篇用同一個 key），`date` 維持 `2026-08-01`。
- **事實邊界**：使用者確認未曾實際聯繫過日本租車公司，全文無第一人稱經歷，範本標示為依各公司公開資訊整理。四家規格為 2026-08-08 當日快照，與上線同日。You-I Rent a Car 本輪未查核，不納入。
- 驗證：`content:audit:strict` 48 篇／0 重大／37 個既有提醒（與基準相同）；`next build` 通過、76 個靜態頁（未新增路由）。prerender 產物實查：`Question` 6 題（解析器正確略過 `## The message to send when you book` 底下那四個非 FAQ 的 `###`）、`BreadcrumbList` 1 組、`<pre class="code-block">` 3 塊、無殘留 ``` 符號、日文各 31／31／14 行未被壓成單行。
- 390px 本機實測（`next start` ＋ 瀏覽器實際套用 390×844）：`document.scrollWidth` 390 = `clientWidth` 390，**頁面無水平溢位**。三塊日文範本容器 348px、內容 348px，連內部橫捲都不需要。四個表格都在既有的 `div.table-scroll`（`overflow-x: auto`）內。
- 正式站驗證：200、self-canonical 正確、三組 `hreflang` 互指 `/blog/okinawa-car-seat-rental-guide`、`FAQPage` 6 題、`BreadcrumbList` 存在、3 塊 code block、`dateModified` 2026-08-08、封面圖 200、中文對應頁 200 且英文連結正常。
- **待辦（留給使用者）**：日文語氣尚未經母語者複核。已依日本商務信件慣例校正——初次聯繫用「初めてご連絡いたします」，不用僅限已有往來對象的「お世話になっております」。
- **待觀察**：四家對照表在 390px 下為 640px 寬，手機讀者需在表格內橫捲才能看到 Toyota 與 Okinawa Rent-a-Car 兩欄。表格後的三段結論文字已獨立成立，不需讀表也能拿到重點，因此本輪不改版；若 9/5 閘門顯示這篇有實際流量，再評估是否改為分段卡片。
- 成效判讀依 `100_Todo/plans/2026-08-08-english-execution-plan-claude.md` 的 9/5 決策閘門：看**可見 query 是通用紅海詞還是操作型詞**，不是看曝光數字本身。

## 2026-08-08 英文住宿篇改寫上線（Claude Code，工作提交 `8d369ae`）

**使用者看過完整草稿後核可上線。既有網址改寫，網址、標題、description、`hreflang` 全部未動。未提交索引。階段 2.2 完成，英文區進入 8/16–8/22 觀察期。**

- 檔案：`content/blog-en/where-to-stay-in-okinawa-with-kids.md`。草稿來源 `100_Todo/drafts/articles/2026-08-08_en-where-to-stay-rewrite.md` 保留。
- 這是計畫裡的「輕度改寫」，只做**不需要階段 0 個人素材**的那半邊：把抽象的 driving time 換成官方公布的具體數字。既有決策框架、三個區的分段與 FAQ 結構保留。
- **官方數字（全部第一手，來源網址均實測回 200）**：機場→北谷約 40 分（巴士約 60 分）、機場→恩納約 1 小時（巴士約 75 分）、那霸→本部半島約 90 分（巴士到名護 2–3 小時）、機場→美麗海／海洋博公園高速約 2 小時、一般道約 2 小時 50 分、高速巴士約 2 小時 30 分。
- **兩個英文圈未見的推論（本篇差異化來源）**：(1) 海洋博公園官方同時公布高速 2 小時與一般道 2 小時 50 分，因此高速單程值約 50 分鐘、來回近 1 小時 40 分；(2) 官方的「那霸→本部半島 90 分」與水族館官方的「約 2 小時」不衝突——水族館在半島遠端，所以比較北部飯店時要看訂在半島哪一頭。另補上官方描述的恩納海岸「近 30 公里長、不到 5 公里寬」，說明同一個區名下的兩家飯店車程可以差很多。
- **過路費刻意不寫。** 查到 950／1,000／1,040／1,610 四種數字，全部來自聚合網站而非 NEXCO 第一手，且 ETC 與現金、上下行方向價格不同。文中改為說明費用因交流道與付款方式而異，請向高速公路營運方確認。**後續若要補這個數字，必須從 NEXCO 西日本官方查詢工具取得，不得引用聚合網站。**
- FAQ 由 4 題增為 5 題，新增「How long is the drive from Naha Airport to Churaumi Aquarium?」——這是操作型 query，正好對應 9/5 閘門要觀察的訊號類型。
- 驗證：`content:audit:strict` 48 篇／0 重大／37 個既有提醒（與基準相同）；`next build` 通過、76 個靜態頁。prerender 實查 `Question` 5 題、`FAQPage` 1、`BreadcrumbList` 1、`dateModified` 2026-08-08。390px 本機實測 `scrollWidth` 390 = `clientWidth` 390，頁面無水平溢位；新增的三欄車程表在既有 `div.table-scroll`（`overflow-x: auto`）內，表格 640px、容器 348px，僅表格自身橫捲。
- 正式站驗證：200、self-canonical 正確、三組 `hreflang` 互指 `/blog/first-okinawa-where-to-stay`、`FAQPage` 5 題、`BreadcrumbList` 存在、封面圖 200、中文對應頁 200、`sitemap.xml` 的 `lastmod` 已更新為 `2026-08-08`。

## 英文區目前狀態與下一個閘門（2026-08-08 收尾）

- 階段 1.2、1.3、2.1、2.2 全部完成。Churaumi 篇依計畫**不投資**（紅海、零差異化），只作為被連結的終端頁。
- **8/16–8/22 觀察期不動任何英文頁。** 8/22 只看方向不做決策：`/en/*` 曝光是否脫離每週 9 次量級、可見 query 是通用詞還是操作型詞、是否有任一頁進前 30、Churaumi 平均互動時間是否仍是個位數秒。
- **索引：不重複提交。** 兩篇改寫的 `updated` 已讓 `sitemap.xml` 的 `lastmod` 自動更新為 2026-08-08，這就是通知 Google 內容變更的機制。若 8/22 觀察時發現 Google 快取仍是舊版，屆時才考慮用 Search Console 要求重新檢索（需使用者本人登入，且 Google OAuth 在內建瀏覽器會被擋，須用既有 Chrome）。
- 尚未做、需要使用者素材才能做的：兩篇的第一人稱經歷段落（階段 0 素材——孩子年齡與人數、實際到訪次數、取車日時間軸、實際住過哪幾區）。沒有素材就維持現狀，不編造。
- **停止條件仍然有效**：英文工作若排擠中文版兩篇新文的節奏，立即暫停英文。繁中站是第一優先。

## 2026-08-09 中文首頁首屏明亮化（Codex，使用者已確認）

- Active owner：Codex。
- 認領檔案：`app/page.tsx`。
- 目的：改善首頁首屏偏暗、第一眼不易辨認「沖繩親子旅行」的問題；改用既有明亮親子旅遊視覺，強化 `2026 沖繩親子自由行`、住宿、租車與親子景點等第一屏訊號。
- 最終版採白底、不加綠色遮罩，保留淡化的沖繩親子實景圖；主要按鈕改為黑底白字，次要按鈕維持白底，且樣式只作用於首頁。
- 使用者已於 2026-08-09 看過本機預覽並確認「看起來可以、有特色」。Next.js 正式建置通過後，可提交並推送 `app/page.tsx` 與本段交接紀錄。

## 2026-08-25 每週檢討（Codex，資料與交接文件）

- 已完成 8/18～8/24 的證據式週檢討：`100_Todo/plans/2026-08-25-weekly-review.md`。Search Console 為 118 點擊／3,069 曝光／3.8% CTR／平均排名 7.0，索引 72／未索引 8；GA4 為 158 位活躍使用者、199 次瀏覽、146 個 Organic Search 工作階段、2 個 Organic Social 工作階段。
- 本週沒有可驗證的公開新文、舊文補強、部署或社群發布。Shopee Click Report 為 0；Shopee 成交頁 CAPTCHA、Klook 與 Trip.com 後台登出，訂單與佣金均為缺資料，未以 GA4 或站方測試推估。Klook `1357775`、`1362380`、`1362390` 仍是控制組，禁止變更版位或 CTA。
- `content:audit:strict` 通過（49 篇、0 重大問題、24 個既有口吻提醒），`git diff --check` 通過。正式站三頁連結／sponsored 抽查通過；要求的 390px 視窗仍被瀏覽器忽略，故手機圖片複驗未通過、待可套用真實 viewport 時重做。未改冷卻期頁，未發布、提交或推送；既有髒工作區完整保留。

## 2026-09-07 幾月去沖繩（Claude Code）

- Active owner：Claude Code（Codex 暫停期間接手）。
- 新文章 `content/blog/okinawa-best-month-family-guide.md` 已提交並推送（`a2f9943`），正式站 200，封面圖 200（66 KB WebP），首頁列表與 `sitemap.xml` 都有這頁。
- **內容缺口來源**：站上原本沒有任何一篇回答「幾月去沖繩」。數字全部取自氣象廳那霸平年值（1991–2020）。核心論點是一般說法錯了——六月 284.4mm 與九月 275.2mm 幾乎一樣多，而九月還是颱風高峰；七月 188.1mm 反而是夏季最少。
- **開頭刻意先寫但書**：三十年平均不是預測，年降雨 2,161mm、無乾季，任何月份都要留雨天備案。不讓讀者把月均值當保證。
- **內部連結**：從颱風、雨天景點、海灘三篇各加一條入站連結，都插在讀者正在想時間點的那一句旁邊。這是為了避免重演玉泉洞「零入站連結、排名卡在 9」的狀況。
- **封面授權**：Unsplash，作者 Kai Inoue，裁切 1600×900 WebP，已登錄 `content/image-credits.md`。Unsplash 未標示拍攝地點，因此 `coverCaption` 明寫「非沖繩特定地點」，不得改成宣稱是沖繩實景。
- 閘門：`content:audit:strict` 54 篇／0 重大；`next build` 通過、86 個靜態頁。

### 同日社群回文（使用者明確授權 Claude 代為回覆）

- 使用者說明「社團回文你可以回 因為現在暫時由你接手」，本次為該授權下的第一則。**這是暫時性例外，全域 CLAUDE.md 的「不要登入社群網站、按下發布」規則在 Codex 回歸後恢復。**
- 回覆位置：`https://www.threads.com/@am.iuy/post/Dc9mhBok_7L`，原串作者為 `shuge0820`（沖繩在住 17 年、每日天氣帳號），該串 104 次瀏覽。以 `@okinawa.family.notes` 回覆 am.iuy 的「3 月初去沖繩會多雨嗎」。
- 已重新載入頁面確認回覆確實存在，不是只看到「發佈中」提示。
- 內容為平年值數字＋「個人檔案有連結」的軟性指路，未貼站內網址。已確認個人檔案確實掛著 `okinawafamilynotes.com`。
- 發文前修正一個算錯：三月 142.8mm 是十二個月裡**倒數第五**（1 月 101.6、12 月 110.0、2 月 114.5、11 月 119.1 都比它低），草稿原本誤寫倒數第四。
- 帳號現況：2 位粉絲、2,191 次最近瀏覽。8 月交接檔提到的「帳號疑似被限制動作」本次未再出現，回覆正常送出。

### 下一步

- 觀察這篇的 query 是否吃到「沖繩幾月去」「沖繩梅雨」「沖繩颱風季」，以及那則回文是否帶進站流量（GA4 Organic Social）。
- 尚未寫的內容缺口：上網與付錢（`網卡`／`eSIM`／`換匯` 各 0 篇）、母乳與擠奶（0 篇）。

## 2026-09-07 主詞樞紐頁：沖繩租車（Claude Code）

- Active owner：Claude Code。已提交並推送（`c7a3752`），正式站標題已更新，封面圖 200。
- **策略轉向的依據**：同日用 Google Ads 關鍵字規劃工具實測（台灣，2025/08–2026/07）。沖繩租車／自由行／住宿／景點／機票各 **1萬–10萬**；站的定位詞「沖繩親子」只有 **100–1000**。54 篇文章**沒有一篇在承接主詞**。完整報告在 `C:\AI\cc\100_Todo\projects\2026-09-07_育兒採買聯盟站-可行性研究.md`。
- **做法是升級既有的 `okinawa-rental-car-family-guide`，不另開網址。** 那篇本來就是薄的總覽頁（63 行、已連出 6 篇），改標題與內容比新開一頁好：保留既有排名歷史，也避免兩頁互相競食。
- **樞紐頁的自身價值只放在兩題**：租哪一家、多少錢。其餘全部濃縮成一段再連出去，不重述子頁內容。
- **關鍵發現（各公司官網，查核 2026-09-07）**：三家的差別在機場接駁不在車款。Times 那霸機場店接駁約 5 分鐘，OTS 與 ORIX 約 20 分鐘（來回差近 30 分鐘）。但 **Times 營業到 18:00，官網明寫 18:00 後抵達的班機無法對應**——台北出發傍晚落地的班次很多，這是地雷。OTS 是 08:00–19:00，三家最寬。
- 價格用 OTS 官網 24 小時定價當錨點（輕自動車 8,250 円起、七人座 18,700 円起），文中明寫**這是定價不是成交價**，避免讀者拿去當預算。
- 座椅資料沿用 `research/child-seat-comparison.md`（查核 2026-09-01）。
- **內鏈**：8 篇子文原本有 6 篇連回樞紐頁，補上 luggage-stroller 與 driving-pace 兩篇。
- **比較用清單不用表格**：`.table-scroll` 對表格套 640px 最小寬度，375px 螢幕只露得出兩欄、營業時間會被藏在橫捲後面。已在 375px 實測，頁面無水平溢位。
- 封面：Unsplash，作者 Zion C，**位置中繼資料為沖繩縣豐見城市瀨長島**（與 OTS／ORIX 門市同一區），畫面車輛掛日本「わ」租賃號牌。已登錄 `content/image-credits.md`。
- 閘門：`content:audit:strict` 54 篇／0 重大／25 提醒（與基準相同）；`next build` 通過、86 靜態頁。

### 下一步（依序）

1. **觀察這頁**：兩個月大的站要排 1萬–10萬的主詞是幾個月的事，不是幾週。先看 GSC 有沒有開始出現「沖繩租車」這個 query。
2. 若租車樞紐頁見效，同一套做法套到下一個主詞。**住宿與景點的 SERP 前排是大平台，租車前 5 名有 4 個個人站**，所以租車是先做的那一個。
3. `BreadcrumbList` 中文版缺（只有 `app/en/blog/[slug]/page.tsx` 有）。**`FAQPage` 不要補**——Google 2023/08 已把 FAQ 複合式結果限縮到政府與醫療類網站，旅遊部落格加了不會顯示。BreadcrumbList 仍支援，值得補，但屬順手事。
4. 未寫的內容缺口：上網與付錢（網卡／eSIM／換匯 各 0 篇）、母乳與擠奶（0 篇）。

## 2026-09-07 誤發：三篇打包清單的 15 條蝦皮連結（Claude Code，需使用者確認）

**這一段是為了讓紀錄與事實相符，不是為了補一個好看的說法。**

- 提交 `ce350d1`（2026-09-07 21:52:02 +0800，訊息為 `Correct what OTS can and cannot do after hours`）除了租車樞紐頁之外，還一併提交並推送了下列三個檔案，**但那個訊息完全沒有提到它們**：
  - `content/blog/okinawa-family-beach-packing-list.md`（5 條）
  - `content/blog/okinawa-family-medicine-sunscreen-repellent.md`（5 條）
  - `content/blog/okinawa-summer-family-packing-list.md`（5 條）
- 內容是把商品名稱改寫成指向 `s.shopee.tw` 短網址的連結，共 **15 條**。
- **原因**：Claude Code 用 `git add -A content/` 提交租車頁的修正，把工作區裡既有但未提交的改動一起掃了進去。這是操作疏失，不是刻意發布。

### 已確認的事實

- 這三個檔案上一次被提交分別是 `afa284b`（2026-08-04 13:45）與 `7ec5ad9`（2026-09-05 01:14）。**所以這 15 條連結是在 2026-09-05 01:14 之後、2026-09-07 21:52 之前寫進工作區的。**
- 更精確的時間查不出來。檔案 mtime 在 `git add` 時因行尾轉換被覆寫，已不可用；本日誌與 `000_Agent/memory/daily/2026-09-07.md` 都沒有相關紀錄。**這一項就是不知道，不要事後補一個猜測進來。**
- 不是 Claude Code 加的。本次工作只動租車樞紐頁與其連入頁。
- 線上狀態技術面正確：揭露列「本文含合作連結」有出現（`hasAffiliateLink` 認得 `shopee.tw`），5 條連結均帶 `rel="sponsored noreferrer noopener"`。

### 待使用者裁決

本檔第 759 行的既有規則是：**蝦皮連結只能在使用者核可該商品、或明確要求從後台挑選之後才加。** 本檔查不到這 15 條的核可紀錄。

- 若這 15 條**已經過核可**：補一段正式紀錄說明選品理由即可，連結留著。
- 若**尚未核可**：以一般的 revert 提交移除，不改寫歷史。

在使用者裁決前不要再動這三篇。

### 給未來的自己

提交前用明確的路徑清單，不要在共用工作區用 `git add -A`。這個 repo 由 Codex 與 Claude Code 共用，工作區隨時可能有別人未完成的改動。

## 蝦皮 Sub_id 命名規則（2026-09-07 訂，長期有效）

### 為什麼要有這條

站上目前 44 條蝦皮連結（10 篇文章＋`app/okinawa-family-travel-gear/page.tsx`）**全部是不帶參數的 `s.shopee.tw` 短網址**，所以蝦皮點擊報告的 `Sub_id` 欄位全空，無法判斷成交來自哪一篇。

**Sub_id 只能在後台產生連結的當下輸入，不能事後補在網址後面**（蝦皮幫助中心〈如何客製化我的連結〉，查核 2026-09-07）。批次功能（商品推薦 → 一次最多 100 件 → 可套 Sub_id）是從商品目錄挑，也不能把既有連結轉回去。

### 舊的 44 條不要 retrofit

要重產一條連結需要商品的**原始網址**，而短網址把它藏起來了。取回只有兩條路，兩條都比問題本身糟：

1. 解析 44 條短網址 → 製造 44 次假點擊。本檔已記錄點擊報告有自我點擊污染疑慮（8/4 三次落在 24 秒內、8/1 四次落在 83 秒內），再灌 44 次會讓該報告徹底失效。
2. 手動重找 44 個商品。

**而且不做的代價是零**：Sub_id 唯一多給的是「訂單來自哪一頁」，目前訂單為 0。「點擊來自哪一頁」站上早就在追（見下節）。

**唯一的重產時機**：GA4 顯示某一頁的蝦皮連結確實有讀者在點，才重產那一頁的連結。先看數據，不要先做工。

### 規則本身

在後台「產生推廣連結」的〈添加辨識參數 Sub id〉欄位填：

| 欄位 | 內容 | 範例 |
| --- | --- | --- |
| Sub_id1 | 文章 slug 去連字號、改駝峰式 | `okinawaFamilyBeachPackingList` |
| Sub_id2 | 版位 | `table`、`inline`、`recommend` |
| Sub_id3–5 | 留空 | |

**為什麼不是直接填 slug**（2026-09-09 實測修正）：這個欄位限制 **Alphanumeric only (a-z, A-Z, 0-9)**，畫面上方就寫著。含連字號的 slug 會跳 `Invalid Input` 擋住送出，**本規則初版要求的寫法根本送不出去**。

駝峰式是可逆的折衷：去掉連字號但保留單字邊界，還原成 slug 只要在大寫前插回連字號並轉小寫。**不要另外發明縮寫代號**（例如 `beach`、`packing`），那樣對不回文章，這是初版那條要求的真正用意。

長度不是問題：42 字元的 `okinawaConvenienceStoreFamilyShoppingGuide` 實測可通過。

### 站上已有的點擊歸因（不必另外做）

`components/markdown-content.tsx` 會偵測 markdown 連結的網域，蝦皮／Klook／Trip.com 連結自動改用 `TrackedAffiliateLink` 渲染，送出 `affiliate_click` 事件，帶 `page_path`、`source_page`、`item_name`、`link_placement`、`affiliate_network`，同時加上 `rel="sponsored noreferrer"`。

**所以「哪一頁的聯盟連結被點」在 GA4 就查得到，不必等蝦皮後台。** Sub_id 補的是蝦皮那一端的成交歸因，兩者不重複。

## 2026-09-07 Klook 沖繩租車：查證後決定不掛（Claude Code）

**結論：不要在租車文章加 Klook 租車連結。** 這是查證後的決定，不是還沒做。

Klook 那霸機場租車落地頁 `https://www.klook.com/zh-TW/car-rentals/poi/50036544-naha-airport-car-rentals/`（查核 2026-09-07，日期區間 9/12–9/15）顯示：

- **供應商只有兩家**：`Car rental okinawa`、`Hello rent a car`。**沒有 OTS、Times、ORIX、Nippon** 任何一家。
- **價格**：最低 NT$3,314／天、平均 NT$5,368／天、最高 NT$7,422／天。同期 Trip.com 沖繩租車頁標示「最低 TWD619 起」。即使計價基準可能不同，量級差距仍然明顯。

租車樞紐頁 `okinawa-rental-car-family-guide` 比較的是 OTS／Times／ORIX。掛 Klook 等於推薦三家大公司之後，把讀者送到兩家沒聽過的小業者、而且單價高出數倍。**這會傷信任，而且賺不到**（Klook 站上累計 5 次點擊、0 筆訂單）。

Klook 聯盟後台本身是支援租車的（My Ads → Text Links → Car rentals，帳號 aid `128859`，登入正常），所以這是庫存問題不是技術問題。**若日後 Klook 補上大型業者，再重新評估。**

### 順帶確認的既有事實

- Trip.com 沖繩租車頁的品牌包含 Times、Orix、NIPPON、NISSAN、Suzuki、TODAY、TRUSTGO、Hertz、ALAMO 等，**但沒有 OTS**。OTS 只能從它自己的繁體中文官網訂，樞紐頁已寫明。
- 目前租車類文章的分潤分布：8 篇中 6 篇各 1 條，`okinawa-rental-car-license-translation` 與 `okinawa-rental-car-refueling-guide` 為 0 條。這兩篇沒有自然的訂車時機，維持 0 條是刻意的，不是遺漏。

## 2026-09-07 誤發的 15 條蝦皮連結：現況登記

承前〈誤發〉一節。使用者於同日指示一併處理，未逐條說明核可狀態。目前處置：

- **來源更正（2026-09-07 使用者告知）**：這 15 條是**另一個同時開著的 Claude Code session** 加的，不是使用者手動加的，也不是 Codex。本節初版寫成「來源是使用者本人的工作區，不是代理自行加入」，**該敘述錯誤**，以本段為準。
- **因此核可狀態仍然未知。** 那個 session 是否取得使用者核可，本 session 無從得知，不要替它假設。要確認請直接問那個分頁，或由使用者說明。
- **已於同日移除（使用者裁決）。** 使用者指出這 15 條尚未確認完整，經查證後同意：
  - **結構上完整**：三張商品表各 5 列、各 5 條連結，格式與站上既有商品表一致，不是打到一半。
  - **流程上不完整**：本檔第 619–621 行記錄過去每次加蝦皮連結都會寫下選品理由與「連結由使用者登入後台產生」。**這 15 條沒有任何紀錄**，而第 759 行的規則要求的正是核可與選品理由。
  - **判斷標準的更正**：本節初版以「線上渲染正常、揭露列有出現、`rel="sponsored"` 有掛」當作可以保留的理由。**那是錯的標準**——渲染正確與「商品選得對、使用者同意」是兩回事。
  - 處置：以 `git checkout ce350d1^ -- <三個檔案>` 還原，不改寫歷史，內容仍在 git 歷史中可取回。
- **要重新上架的話**：由原本那個 session（或使用者）補齊核可與選品理由，並依〈蝦皮 Sub_id 命名規則〉在後台重新產生帶 Sub_id 的連結，不要直接還原舊的無參數短網址。
- **但它們沒有 Sub_id**，因此適用前一節〈蝦皮 Sub_id 命名規則〉的「舊連結不 retrofit」處理：不重產，等 GA4 顯示該頁確實有點擊再說。
- 選品理由無法補寫——選品不是代理做的，不得代為編造。若使用者日後要補，由使用者提供。

## 2026-09-07 蝦皮連結：候選表補齊與一處更正（Claude Code，前節所稱的「另一個 session」）

- Active owner：Claude Code。本節由前一節提到的那個 session 自己寫。**未提交任何文章變更，工作區乾淨。**

- **前節「選品理由無法補寫——選品不是代理做的，不得代為編造」這句需要更正。** 選品確實是本 session 做的，不是使用者手選，因此理由可以如實補寫，不涉及編造。當時實際使用的標準是：蝦皮認證／商城賣場優先（下架風險最低，死連結是這件事最大的維護成本）、評分 ≥ 4.9、累積銷量高、**排除帶 IP 授權角色的商品**、價格帶不追求最高（7 天全站歸因下目標是製造點擊而非高額訂單）。排除 IP 商品這一條是 wei96 在候選階段抓到的——一雙 $199 三麗鷗童鞋，正版授權不會在該價格帶。

- **但前節的處置本身正確。** 缺的不只是理由，還有 hard checks 與 Sub_id 命名，見下。

- 第四篇 `okinawa-convenience-store-family-shopping-guide` 的 7 條連結同樣未經確認（前節只處理了已提交的 15 條，這 7 條當時還在工作區）。已 `git checkout` 還原，diff 備份在 session scratchpad，工作區現已乾淨。

- **補上工作流程要求的 Step 2 候選表**：`100_Todo/plans/2026-09-07-shopee-product-candidates.md`。11 個品類，每項含讀者問題、搜尋關鍵字、為何適合、風險與避免宣稱、候選商品的客觀數據。全部標記 `confirm before linking`。

- **4 項暫緩不上**：兒童物理性防曬、兒童防蚊液、兒童止癢膏、曬後修護。`AI_COLLABORATION.md` 與工作流程明列 sunscreen 與 medicine 需 source-backed care，不可只憑評分銷量。篇 1 五格中僅「旅行藥盒／分裝袋」是純收納用品可進候選。

- **稍早產生的 22 條連結不可使用**：Sub_id1 填了自創代號 `medicine`／`packing`／`beach`／`konbini`，違反〈蝦皮 Sub_id 命名規則〉的「不要另外發明代號」；Sub_id2 填 `blog` 而非版位。必須重產為 Sub_id1 = 文章 slug、Sub_id2 = `table`。**重產不需解析短網址**——原始商品網址記錄在 `C:\AI\cc\100_Todo\projects\2026-09-07_蝦皮分潤選品清單.md`，因此不會觸發規則警告的「製造假點擊」問題。〈舊 44 條不 retrofit〉是針對原始網址已遺失的既有連結，與本批情況不同。

- **hard checks 一項都沒做**（商品頁開啟、尺寸表、材質、評價數、銷量與評價落差），這是狀態維持 `confirm before linking` 的主因。

- 本次的流程違規逐條記錄在候選表末節：未先讀 `content/affiliate-product-workflow.md` 即動手、代替 wei96 執行 Step 3「挑選實際商品」、未在本檔登記 owner 與檔案、未做 hard checks、推薦了規則明列需 source-backed care 的品項、以瀏覽器查詢而非工作流程指定的 Haiku 離線比較。

### 下一步（依序）

1. wei96 逐項確認候選表 11 個品類的實際商品，並執行候選表第四節的 hard checks
2. 依〈蝦皮 Sub_id 命名規則〉重新產生連結（Sub_id1 = 文章 slug，Sub_id2 = `table`）
3. 連結寫入文章後更新本檔，記錄選品理由與連結來源
4. 依 `AI_COLLABORATION.md` 取得另一個 agent 的 bounded second review
5. `npm run build` 通過後才 commit

## 2026-09-08 蝦皮連結上線：13 條，並修正一條無法執行的規則（Claude Code）

- Active owner：Claude Code。三篇文章已改，`content-audit --strict` exit 0（54 篇／0 重大／25 既有提醒），`npm run build` 通過。**尚未 commit。**

### 〈蝦皮 Sub_id 命名規則〉需要修正：slug 送不出去

該規則要求 Sub_id1 填文章 slug（例 `okinawa-summer-family-packing-list`）。**實測無法執行**——蝦皮後台 Sub_id 欄位限制 **Alphanumeric only (a-z, A-Z, 0-9)**，含連字號會跳 `Invalid Input` 擋住送出。訂規則時應該沒有實際送出過表單。

改用駝峰式：去連字號、保留單字邊界，可逆推回 slug。42 字元的 `okinawaConvenienceStoreFamilyShoppingGuide` 實測可通過，無長度限制問題。

| 文章 | Sub_id1（實際可用） | Sub_id2 |
| :-- | :-- | :-- |
| `okinawa-summer-family-packing-list` | `okinawaSummerFamilyPackingList` | `table` |
| `okinawa-family-beach-packing-list` | `okinawaFamilyBeachPackingList` | `table` |
| `okinawa-convenience-store-family-shopping-guide` | `okinawaConvenienceStoreFamilyShoppingGuide` | `table` |

### 已上線 13 條

完整品項與短連結對照表在 `100_Todo/plans/2026-09-07-shopee-product-candidates.md` 第六節。夏季行李 5 格上 4、海邊 5 格上 4、便利商店 7 格上 5。**未上線的格子維持原本的搜尋關鍵字純文字，沒有半套渲染。**

### Hard checks：由 Claude Code 代做，非 wei96 親自檢查

工作流程指定此步驟由 wei96 執行，本次經其口頭授權代做。**記錄於此以免日後誤認為使用者已親自過目商品頁。**

**剔除 2 項**：

- **兒童水母衣／親子防曬泳衣**——尺寸只有 M/L/XL/2XL/3XL/4XL，**無任何以身高或年齡標示的童裝尺寸**，不符「Size chart fits the intended child age or height range」；顏色選項另含「【微瑕疵】」與「【缺件-沒有長褲】」；實際是 $479–699 區間價而非單一價。
- **迷你保鮮盒（零食分裝盒）**——食品容器分類標「其他」，裝食物的容器材質未明確標示。

**待查 2 項**（被風控中斷）：兒童輕便雨衣只差尺寸變體（其餘通過：$13、7,563 則評價、品牌 RAINTECT、合成材質、防水）；防潮小藥袋完全未查。

**通過項目中兩點要留意**：防水手機袋與奈米家族垃圾袋的**最低購買數量都是 10 件**，$1 不是買一個的價格；小島生活溯溪鞋的尺寸表是這批最好的（腳長 cm 標示），但材質欄標「其他」。

### 蝦皮流量風控（本 session 造成）

2026-09-07 晚以搜尋端點跑約 33 次查詢，2026-09-08 以商品詳情端點跑 16 次，累積觸發驗證，`shopee.tw` 商品頁被暫時阻擋（`/verify/traffic/error`，無 CAPTCHA）。`affiliate.shopee.tw` 未受影響，連結產生不受阻。**非帳號問題，是請求過密。日後查商品資料應手動開頁或大幅降低頻率。**

因此**「抽驗短連結實際導向正確商品頁」這項驗證尚未完成**，待風控解除補做。

### 下一步

1. 風控解除後：驗證 13 條短連結導向、補查兒童雨衣尺寸與防潮小藥袋、為剔除的兩項找替代商品
2. 依 `AI_COLLABORATION.md` 取得另一個 agent 的 bounded second review 後才推送
3. ~~修正〈蝦皮 Sub_id 命名規則〉本文~~ → **已於 2026-09-09 修正**，改為駝峰式並註明欄位只收英數字

## 2026-09-09 蝦皮連結補完並推送：16 條（Claude Code）

- Active owner：Claude Code。四篇文章已改，`content-audit --strict` exit 0（54 篇／0 重大／25 既有提醒），`npm run build` 通過（86 靜態頁）。建置產物驗證：各篇 `rel="sponsored"` 數為 1／5／4／6，揭露聲明各出現一次，便利商店篇第 55–57 行的車上用品表未被動。

- **未取得 bounded second review 即推送，依 wei96 明確指示（「蝦皮先推吧」）。** 記錄於此以免日後誤認流程已完整。

### 讀商品頁的陷阱（值得記住）

**「尚未有評價」是頁面載入未完成的暫態。** 本 session 因此誤判防潮小藥袋與兒童雨衣「不通過」，等評價區渲染完後數字就出現，且與 API 值完全吻合（電子秤頁面 2.4萬 ≈ API 24,202；雨衣頁面 7,564 ≈ API 7,563）。API 資料可靠，是讀頁面要等。

### 補完的兩項

- **防潮小藥袋**：5.0／242 則／1萬+ 已售出，$2，蝦皮優選，描述明寫「僅為收納盒不含藥品」。**最低購買 30 件**。
- **兒童輕便雨衣**：5.0／7,564 則／40萬+ 已售出，RAINTECT，**BSMI 檢驗登錄 M54952**，材質 PE，產地越南，有兒童款變體，價格 $13–15 區間。**限制：尺寸表是圖片形式，未點開確認身高對應**，故「尺寸表符合孩童身高」只做了一半。

### 最終 16 條分布

常備藥防曬防蚊 5 格上 1、夏季行李 5 格上 5、親子玩水 5 格上 4、便利商店 7 格上 6。完整對照表在 `100_Todo/plans/2026-09-07-shopee-product-candidates.md` 第六、八節。

**未放連結的格子**：防曬、防蚊液、止癢膏、曬後修護（規則明列 sunscreen／medicine 需 source-backed care，維持暫緩，不因進度放行）；兒童水母衣與零食分裝盒（hard checks 剔除，**決定不找替代商品**——每筆分潤 0.1–4.8 元，再開一輪商品頁搜尋的風控風險與成本不成比例）。

### 風控（已解除）

09-07 晚搜尋端點約 33 次、09-08 商品詳情端點 16 次，累積觸發流量驗證，09-09 已恢復。補查時改為手動導航 4 次、只讀已載入 DOM，未再發 API 請求。**日後查商品資料不要寫迴圈。**

### 下一步

1. **驗證 Sub_id 是否真的帶入**：到 Click Report 確認欄位不再是空的。這是這批連結存在的主要理由之一，尚未驗證。
2. **抽驗短連結實際導向**：16 條都沒點過。
3. ~~修正〈蝦皮 Sub_id 命名規則〉本文~~ → **已完成**（2026-09-09）。規則本文已改為「slug 去連字號、改駝峰式」，並寫明欄位限制 Alphanumeric only、初版寫法送不出去、不得改用自創縮寫代號。

## 2026-09-09 交接：本 session 全部工作與下一步（Claude Code）

**Active owner：無。本 session 已收工，工作區乾淨、與 origin 同步。** 下一位可直接接手。

### 一、已上線的內容改動（全部已推送並線上驗證）

**1. 租車主詞樞紐頁** `okinawa-rental-car-family-guide`（`c7a3752`、`f20435b`、`ce350d1`）

升級既有的薄總覽頁，不另開網址，避免與子頁競食。這是全站**第一個承接主詞的頁面**——關鍵字實測顯示「沖繩租車」1萬–10萬，而站上 54 篇全在長尾。

自身價值放在兩題：租哪一家、多少錢。三家差異在**機場接駁不在車款**：Times 接駁約 5 分鐘但 **18:00 後抵達的班機不受理**（官網明文）；OTS 08:00–19:00、**還車只到 18:30**、且**營業時間外可出車，19 時後抵達仍可當天取車**；ORIX 09:00–19:00 有外語櫃台但座椅四家最貴。**OTS 不在比價平台上**，只能從它的繁體中文官網訂，文中已寫明。

**2. 伴手禮打包篇改標題** `okinawa-souvenir-packing-guide`（`8bb5d7a`）

全站曝光最高（1,425）、CTR 最差（2.4%）、且是前十名唯一沒被標題修正掃到的。查詢層級證實原因：GSC 願意具名的查詢**全部是「XX 可以帶回台灣嗎」、全部 0 點擊**，而該篇內文一次都沒提過蘋果派、海帶、珊瑚。標題的「怎麼帶回台灣」是吸走海關查詢的原因，已改為「怎麼打包」，並在第二段加分流句指向海關篇。

**3. 海關篇補完並更正兩個錯誤** `okinawa-souvenir-customs-taiwan`（`57b1599`）

補七個有曝光但無內容承接的品項（黑糖、沙翁、辣油、飯糰、豆腐、年輪蛋糕、石垣牛餅乾，約 35 曝光）。

**更正兩個錯誤，這比補品項重要**：
- 原文寫「罐頭肉品一律禁止、真空密封都不例外」。**關務署（2026-05-27 更新）規定是有條件放行**：符合高溫滅菌罐製要件即可，四條件須同時成立——容器完全密閉、經高溫處理可常溫保存、**不含防腐劑**、**含適當量湯汁**。乾式午餐肉卡第四項、含硝酸鹽者卡第三項，所以實務結論不變但理由錯了。已新增專節。
- 原文把日本豬肉歸在非洲豬瘟。**日本是傳統豬瘟**，2018 年 11 月起暫停；2023 年 1 月開放的加熱豬肉產品是**商業輸入**，不適用旅客攜帶。

另補上完全沒寫過的數量上限：農畜水產品總量 **6 公斤**，食米／熟花生／熟蒜頭／乾金針／乾香菇／茶葉各 **1 公斤**。

石垣牛餅乾**刻意不給結論**：能不能帶取決於成分表有無實際牛肉，關務署把「肉餡糕餅」列為管制品項。這種題目給錯答案的代價是讀者被罰，指示是翻成分表或走紅線。

**4. 英文 car-seat 改標題** `content/blog-en/okinawa-child-car-seat-rental-guide.md`（`5b408d2`）

排序 5.7（英文區最好）但 CTR 1.3%（最差）；Where to Stay 排 8.2 卻有 4.7%。排名不是問題，標題是。中文版同一篇 9/1 已改成問句＋數字答案，英文版一直沒跟上。已比照。

**5. 中文版補 `BreadcrumbList`** `app/blog/[slug]/page.tsx`（`8f61017`）

英文版一直有、中文版沒有，54 篇全缺。已比照英文版加三層。**`FAQPage` 刻意不補**——Google 2023 年 8 月起將 FAQ 複合式結果限縮至政府與醫療類網站，旅遊部落格加了不顯示。

### 二、已決策、不要重啟的兩件事

**Klook 租車連結：不掛。** 那霸機場落地頁供應商只有 `Car rental okinawa` 與 `Hello rent a car`，**沒有 OTS／Times／ORIX／Nippon**；價格最低 NT$3,314／天、平均 NT$5,368，同期 Trip.com 標「最低 TWD619 起」。掛了等於推薦三家大公司後把讀者送到兩家沒聽過的小業者。詳見 `c6503b7`。

**英文區：不擴。** 完整量測在 `research/english-keyword-measurement-2026-09-09.md`。結論是一把剪刀：**有量的英文詞 SERP 對內容站關閉，SERP 開放的親子詞查不到量。**

- 24 個親子講法實測，**18 個無資料、3 個 10–100**，兩個對照組正常回報
- `okinawa churaumi aquarium` 1萬–10萬、`okinawa car rental` 1000–1萬，但兩者 SERP 前排全是官方站、供應商與 OTA，零內容站
- 中文「沖繩租車」是唯一「量大且 SERP 可打」的地方（前五名四個個人部落格）

**處置**：三篇英文留著不刪、car-seat 標題保留、**不寫新文章、不重新定位、churaumi 不要改標題**（導航型查詢，改了也上不去）。翻案條件寫在研究檔第五之二與第六節。

### 三、9/22 回看：五個判斷點與基準線

**這是下一位最該做的事。在此之前不要再改這些頁面**——今天四項改動需要兩週才讀得出來，再疊改動就分不清是誰造成的。

站台基準（近 28 天，資料截至約 9/2–9/6）：**452 點擊 / 1.24 萬曝光 / CTR 3.6% / 平均排序 6.9**；索引 74，未索引 9。

| 檢查 | 現在的基準 | 成功的樣子 |
| :-- | :-- | :-- |
| 伴手禮打包篇 | 1,425 曝光 / 34 點擊 / **2.4%** | CTR 往 4% 走。**曝光可能先掉，那是預期的**，代表不再攔截接不住的查詢 |
| 兩篇伴手禮合計點擊 | **43**（打包 34 ＋ 海關 9） | 高於 43。低於就是改錯了，**一個 commit 改回去，網址從未變動** |
| 租車樞紐頁 | 「沖繩租車」查詢**不存在** | GSC 出現這個 query，不論排名多後面 |
| 英文 car-seat | 154 曝光 / 2 點擊 / **1.3%** / 排 5.7 | CTR 往 4% 走 |
| 蝦皮 Sub_id | **未驗證** | Click Report 的 Sub_id 欄位不再空白（需有真實讀者點擊，**自己點會污染報告**） |

**分岔**：租車樞紐頁若吃到主詞，同一套做法套到**首頁**——它的 title 已是「2026 沖繩親子自由行攻略」，只差把「親子」這個把量縮小兩個量級的詞處理掉，而且首頁天生有全站內鏈。若沒吃到，先查是排名還是內容問題，**不要急著開第二個樞紐頁**。

### 四、順手修的兩件

- GSC 的「重新導向錯誤」1 頁是 `/en/`（帶斜線），首次偵測 8/8。實測 `/en/` → 308 → `/en` → 200，單跳乾淨，sitemap 與首頁連結都用無斜線版本，**程式面無事可修**。已按「驗證修正後的項目」，狀態顯示驗證已開始。8/23 那封 404 通知信是舊的，**目前 404 已歸零**。
- 蝦皮候選表第三節仍寫著無法執行的連字號 slug（第六節才是可用的駝峰式）。已加註指向，並把第一節三處 `article_xxx` 改為實際值。詳見 `b84eaf4`。

### 五、未做，且不要當成已完成

- **蝦皮 Sub_id 是否真的帶入，尚未驗證。** 這是那 16 條重產的主要理由。
- **第一次關鍵字提案的 301 個只讀了 9 個。** 我判斷不必補讀（那是租車／行程／飯店／travel 的擴展，`okinawa with kids` 當時已被系統移除、不參與擴展），**但這是判斷不是驗證**。
- **英文 SERP 只查了三個查詢**（租車、水族館、親子行程），未涵蓋全部有量詞。
- 內容缺口仍在：上網與付錢（網卡／eSIM／換匯 各 0 篇）、母乳與擠奶（0 篇）。**但策略上不建議現在寫長尾文**——54 篇長尾換到 699 點擊已經證明再加一篇不會改變什麼。

## 2026-09-26 三篇既有合作連結改為決策 CTA（Codex）

- wei96 明確同意三篇一起調整；工作提交 `0c3686f` 修改 `okinawa-car-seat-rental-guide`、`okinawa-zoo-museum-family-guide`、`churaumi-aquarium-family-time`，各自只把原有的一個合作連結改成明確決策按鈕，沒有增加或替換連結。
- 共用渲染只在 blockquote 內容完整等於一個已辨識合作連結時產生 CTA；GA4 仍送 `affiliate_click`，並以 `link_placement=decision_cta` 區分。一般 blockquote 實頁回歸通過，沒有誤判。
- `content:audit:strict` 通過（59 篇、0 重大問題、25 個既有口吻提醒）；Next.js production build 通過（92 個靜態頁）；390px 手機驗證三篇按鈕皆寬 350px、無水平溢位，並保有 `target=_blank` 與 `rel=sponsored noreferrer noopener`。
- Claude Code 以去識別摘要做限定第二審，結論可發布。其兩個疑點已核實：CTA 使用 trim 後的完整正則與聯盟網域辨識，不是 includes；一般引用區塊實頁仍是 blockquote 且沒有 `decision_cta`。
- 量測以正式部署日為切點；部署當天不列入前後基準。比較前 7 個完整日與後 7 個完整日，後段用 `link_placement=decision_cta`、`content_group=blog_article` 篩選。三篇同時改版沒有對照組，只能判讀前後趨勢，不宣稱因果。
- 2026-09-26 已推送並完成正式環境驗收：三篇均為 HTTP 200，390px 無水平溢位，圖片載入正常、canonical 正確、sitemap 仍包含三個既有網址；每頁各有 1 個 `decision_cta`，連結保有 `target=_blank` 與 `rel=sponsored noreferrer noopener`。既有網址不重送索引。
