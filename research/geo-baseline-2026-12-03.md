# GEO 基準：AI 搜尋有沒有引用本站（2026-12-03）

目的：記錄 AI 搜尋引擎回答本站主題時，有沒有把 okinawafamilynotes.com 列為來源。之後每次大改內容或結構化資料，用同一組問題重測比較。

## 測法

- 工具：Claude in Chrome（使用者的 Chrome）。
- Perplexity：未登入，匿名只能搜 2 題，第 3 題起要求登入，所以只測了 2 題。
- ChatGPT：已登入的免費帳號，開「網頁搜尋」模式送出（網址 `chatgpt.com/?hints=search&q=問題`）。
- 判斷方式：在回答區的 HTML 搜尋 `okinawafamilynotes`。ChatGPT 的來源標籤「網域 +N」裡收起來的來源，不一定會出現在 HTML 中，所以「沒引用」有小機率是漏看。
- AI 回答每次都可能不同，單次結果只能當參考，重測時每題最好跑 2 次。

## 結果

| # | 問題 | 對應文章 | Perplexity | ChatGPT |
|---|---|---|---|---|
| 1 | 美麗海水族館帶小孩要待多久 | churaumi-aquarium-family-time | **有引用**（10 個來源中排第 5） | 沒有（引用 2 個來源） |
| 2 | 小孩在沖繩半夜發燒怎麼辦 | okinawa-child-sick-injured-guide | 沒有（來源多為台灣衛福部、醫院） | 沒有（沒附來源） |
| 3 | 日本租車小孩幾歲不用安全座椅 | okinawa-car-seat-rental-guide | 未測（要登入） | 沒有（引用日本警察廳、Toyota 租車） |
| 4 | 沖繩國際通廁所在哪裡 | okinawa-kokusai-dori-family-guide | 未測 | 沒有（引用那霸市公所等） |
| 5 | 那霸機場行李寄放 | okinawa-naha-airport-luggage-storage-family-guide | 未測 | 沒有（引用那霸機場官網等） |
| 6 | 沖繩蘋果派可以帶回台灣嗎 | okinawa-souvenir-customs-taiwan | 未測 | 沒有（引用台灣關務署等） |
| 7 | 沖繩美國村停車場免費嗎 | okinawa-american-village-family-guide | 未測 | 沒有（沒附來源） |
| 8 | 沖繩尿布奶粉哪裡買 | okinawa-baby-supplies-shopping-guide | 未測 | 未完成（送出兩次都沒產生回答） |
| 9 | 福岡親子吃什麼 | fukuoka-family-food-guide | 未測 | 沒有（引用 1 個來源）；文章 12/2 才上線 |
| 10 | 沖繩單軌兒童票幾歲免費 | okinawa-yui-rail-family-guide | 未測 | 沒有（引用 1 個來源） |

**總計**：有測的 11 次裡，被引用 1 次（Perplexity 第 1 題）。

## 觀察

- ChatGPT 偏好引用官方網站（警察廳、機場、市公所、關務署）。本站要被引用，需要提供官方沒寫、但對家長有用的整合資訊和實際經驗。
- 第 2 題兩個 AI 都沒提到沖繩 #7119（2024 年 9 月開始、支援中文的急救諮詢電話）。這是本站有、別人缺的資訊，最有機會被引用。
- Perplexity 有引用的那篇，開頭第一段就直接給數字（官方平均 1.5～2 小時，親子抓 2～3 小時）。

## 下次重測

- 時間：2027-01 上旬，或 FAQPage 結構化資料上線後 2～4 週。
- Perplexity 先登入，10 題都測；第 8 題補測。
- 指標：被引用次數 / 測試次數（這次是 1/11）。
