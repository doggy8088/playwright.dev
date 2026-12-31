# Playwright 文件 zh-TW 術語字典與風格指南

本字典適用於本儲存庫所有 .mdx 文件翻譯，請在翻譯前先搜尋是否已有對應詞彙，若需新增詞條，請依照現有格式追加並保持字母排序。

## 翻譯原則
- 保留專有名詞：Playwright、JavaScript、TypeScript、Node.js、CI、CD、Docker、API、CLI 等不翻譯。
- 介面/類別/方法/選項名稱一律保留原文（以反引號標示，例如 `page.locator()`）。
- 句首術語與段落標題首字母大小寫依原文；一般敘述採台灣常用語氣，避免過度直譯。
- 連結文字沿用原文，必要時於括號補充中文註解。
- 英文變數、程式碼與參數值不翻譯。
- 標點使用全形中文標點，程式碼區塊與行內程式碼附近保留半形。

## 常用對照
- assertion → 斷言
- async → 非同步
- await → 等待（await 保留於程式碼）
- browser → 瀏覽器
- browser context → 瀏覽器情境（BrowserContext 保留原文）
- CI → CI（不翻譯）
- CLI → CLI（不翻譯）
- codegen → 錄製測試（codegen 工具保留原文作為功能名）
- console message → 主控台訊息
- coverage → 覆蓋率
- debug → 除錯（台灣標準用詞；舊版字典作「偵錯」，2026-12-13 起統一為「除錯」）
- device → 裝置
- emulation → 模擬
- evaluation → 求值／執行評估（視語境）
- event → 事件
- exception/error → 例外／錯誤（Exception/ Error 類別名不翻）
- fixture → 佈置（測試佈置）
- flaky → 不穩定（flaky 測試）
- frame → 框架（Frame 類別名不翻）
- handle → 控制代碼（句內名詞）；元素控制代碼（ElementHandle）
- headless → 無頭（模式）
- hook → 掛勾（測試掛勾）
- inspector → 檢查器
- locator → 定位器
- mock → 模擬（名詞/動詞視語境）
- network → 網路
- parallel → 平行
- permission → 權限
- playwright test → Playwright Test（產品名通常不翻；側邊欄/導覽可譯為「Playwright 測試」）
- plugin → 外掛
- poll → 輪詢
- retries → 重試次數
- route → 路由
- screenshot → 螢幕截圖
- selector → 選擇器
- snapshot → 快照
- tracing/trace viewer → 追蹤/追蹤檢視器
- timeout → 逾時
- viewport → 檢視區
- WebSocket → WebSocket（不翻）
- patch → 補丁
- cheatsheet → 速查表

## 語體建議
- 多用「您」與禮貌語氣，技術說明保持中性精準。
- 句子盡量短，先重點後補充。
- 英文行內碼以反引號包裹；區塊碼使用原樣格式。

## 範例
- 原文：Use locators to find elements.
- 建議：使用定位器尋找元素。

---

## 新增術語（aria-snapshots 相關）
- accessibility tree → 無障礙樹
- aria snapshot → aria 快照
- accessible element → 無障礙元素
- accessible name → 無障礙名稱
- role → 角色（ARIA/HTML 角色保留原文）
- attribute → 屬性
- hierarchical structure → 階層結構
- tree-like syntax → 樹狀語法
- node → 節點
- indentation → 縮排
- YAML representation → YAML 表示法
- partial matching → 部分比對
- strict matching → 嚴格比對
- regular expression → 正規表示式
- Chrome DevTools → Chrome DevTools（產品名不翻）

## Service Worker 相關術語
- service worker → Service Worker（專有名詞不翻譯）
- fetch event → fetch 事件（`FetchEvent` 類別名保留原文）
- proxy → 代理
- cache/caching → 快取
- offline → 離線
- registration → 註冊
- activation → 啟動
- interception → 攔截
- handler → 處理器
- listener → 監聽器
- transparent → 透明
- optimization → 最佳化
- main script → 主腳本
- external network → 外部網路
- sub-frame → 子框架

如需新增詞條，請於本檔案最後追加，並附上簡短語境說明。

## 新增術語（test-projects 相關）
- project → 專案（測試專案）
- configuration → 組態設定
- dependencies → 相依性
- teardown → 拆除（測試拆除）
- setup → 設定（測試設定）
- filter → 篩選器
- logical group → 邏輯群組
- environment → 環境
- staging → 測試環境
- production → 正式環境
- subset → 子集合
- worker → 工作程序
- sequence → 序列
- registry → 註冊表
- branded browsers → 品牌瀏覽器
- emulated → 模擬的
- tablet → 平板電腦
- mobile devices → 行動裝置
- desktop → 桌面
- viewport → 檢視區
- profile → 設定檔

## 新增術語（UI Mode 相關）
- UI Mode → UI 模式
- timeline → 時間軸
- sidebar → 側邊欄
- attachment → 附件
- metadata → 元資料 (Metadata 類別名保留原文)
- watch mode → 觀看模式
- time travel → 時光旅行
- pop out → 彈出
- pick locator → 選擇定位器
- DevTools → DevTools（產品名不翻譯）
- playground → 操作區
- tab → 分頁標籤
- slider → 滑桿
- icon → 圖示
- endpoint → 端點
- interface → 介面
- container → 容器
- terminal → 終端機
- hover → 懸停
- expand → 展開
- block → 區塊
- triangle → 三角形
- strict mode → 嚴格模式

## 新增術語（test-reporters 相關）
- reporter → 報告器
- built-in → 內建
- custom → 自訂
- verbosity → 詳細程度
- terminal → 終端機
- output → 輸出
- inline → 內嵌
- self-contained → 自包含
- automatically → 自動
- override → 覆寫
- upload → 上傳
- attachment → 附件
- sharded → 分片的
- facilitate → 促進
- merge → 合併
- hash → 雜湊值
- stable → 穩定
- comprehensive → 全面的
- stdout → stdout（保留原文）
- relative to → 相對於
- ANSI control sequences → ANSI 控制序列
- by default → 預設情況下
- name prefix → 名稱前綴
- failure annotations → 失敗註解
- stack trace → 堆疊追蹤
- matrix strategy → 矩陣策略
- obscure → 遮蔽
- file view → 檔案檢視
- implement → 實作
- open source → 開放原始碼
- spam → 產生過多輸出
- concise → 簡潔
- character → 字元
- flaky → 不穩定（測試）
- retry → 重試

## 新增術語（test-retries/sharding/timeouts 相關）
- sharding → 分片
- shard → 分片
- worker process → 工作程序
- parallelization → 平行化
- granularity → 細度
- CI pipeline → CI 管道
- matrix → 矩陣
- blob report → blob 報告
- artifacts → 工件/成品
- retention → 保留
- merge-reports → 合併報告
- timeout → 逾時
- assertion → 斷言
- fixture teardown → 佈置拆除
- global timeout → 全域逾時
- action timeout → 動作逾時
- navigation timeout → 導航逾時
- low-level → 低階
- pre-configured → 預先組態設定
- resource usage → 資源使用
- serial mode → 序列模式
- independent → 獨立的
- dependent → 相依的
- subsequent → 後續的

## 導覽／側邊欄用詞（版本側邊欄）
- Playwright Test → Playwright 測試（側邊欄/導覽顯示；內文遇產品名仍保留 Playwright Test）
- Migration → 遷移（也可視情境使用「移轉」，本專案一律用「遷移」以維持一致）
- Test Runner → 測試執行器（泛稱執行器）
- Test Reporter → 測試報告器
- Experimental → 實驗性（功能或章節標示）

說明：
- 側邊欄屬於導覽 UI，偏向中文在地化顯示；文件內文若指涉產品或官方名詞，依「常用對照」保留原文或照既定譯法。
- 若未來 upstream 側邊欄新增新節點，請參照本節新增或沿用用詞，避免中英混雜。

## 新增術語（agent-cli／MCP 相關，2026-12-13）
- capability / capabilities → 功能（`--caps` 的值 core/network/storage/testing/vision/pdf/devtools/config 保留英文）
- coding agent → 程式開發代理；agent → 代理程式（Agent 作為產品稱呼保留原文）
- skill → 技能（skill 作為功能名保留原文）
- session → 工作階段；persistent session → 持久工作階段
- daemon → 常駐程序
- dashboard → 儀表板（Playwright Dashboard 保留原文）
- vision mode → 視覺模式；headed mode → 有頭模式（對應 headless → 無頭模式）
- accessibility snapshot → 無障礙快照；snapshot-based → 以快照為基礎；coordinate-based → 以座標為基礎
- bounding box → 邊界框；subtree → 子樹；stale (ref) → 失效的（ref）
- element ref → 元素 ref（ref 為快照中的參照識別字，保留原文）；element reference → 元素參照
- context window → 上下文視窗；token-efficient → 省 token（token 保留英文）
- workspace → 工作區；workspace root → 工作區根目錄；output directory → 輸出目錄
- annotate / annotation → 標註；action callout / annotation → 動作標註；callout → 標註框
- chapter card → 章節卡片；chapter marker → 章節標記
- screencast → 即時畫面（工作階段預覽）／螢幕廣播（screencasting 動作）
- origin → 來源（allowed/blocked origins → 允許／封鎖的來源）
- sandbox → 沙箱；bind → 繫結；port → 連接埠；flag → 旗標
- secrets → 機密資訊；placeholder → 預留位置；redacted → 遮蔽
- settle timeout → 穩定等待逾時
- heal (tests) → 修復；scrape → 擷取；data extraction → 資料擷取
- attach → 附加；detach → 分離／解除附加；channel（瀏覽器）→ 頻道
- remote debugging → 遠端除錯；browser extension → 瀏覽器擴充功能；extension → 擴充功能
- dialog → 對話框；file chooser → 檔案選擇器；dropdown → 下拉選單
- checkbox → 核取方塊；radio button → 單選按鈕；combobox → 組合方塊；textbox → 文字方塊
- tooltip → 工具提示；modifier key → 修飾鍵；drag and drop → 拖放；coordinate → 座標
- navigation → 導航；command → 指令；workflow → 工作流程
- network traffic → 網路流量；header → 標頭；request/response body → 請求／回應主體
- status code → 狀態碼；blocklist → 封鎖清單；guardrail → 防護措施
- network mocking → 網路模擬；mocked route → 模擬路由；fulfill（route）→ 直接回應；rewrite（request）→ 改寫
- authentication → 身份驗證（沿用站內既有譯法）；storage state → 儲存狀態；state persistence → 狀態持久化
- token（驗證）→ 權杖；key-value pair → 鍵值對；domain → 網域
- device pixel ratio → 裝置像素比；full-page screenshot → 整頁截圖；pixel → 像素
- client → 用戶端；agentic loop → 代理迴圈；schema → 結構描述
- best practices → 最佳實務；prerequisites → 前置需求；getting started → 開始使用
- one-click install → 一鍵安裝；manual setup → 手動設定；prompt → 提示
- hallucinated tool call → 幻覺工具呼叫；codebase → 程式碼庫
- modal state → 模式狀態；overlay → 覆蓋層；highlight → 醒目提示
- debugger → 除錯器；geolocation → 地理位置；clipboard → 剪貼簿；serialize → 序列化
- exploratory testing → 探索式測試；form validation → 表單驗證；computed styles → 計算後的樣式
- expectation → 預期；step over → 單步執行（跳過呼叫）；walkthrough → 示範流程
- replay → 重播；stylesheet → 樣式表；use case → 使用情境；issue（GitHub）→ 議題
- video recording → 影片錄製；tab（瀏覽器）→ 分頁；expiration → 到期時間；Unix timestamp → Unix 時間戳記
- predicate → 述詞（predicate）；bug reproduction → 錯誤重現；fallback（名詞）→ 備援
- Parameter/Type/Required/Description（表格表頭）→ 參數／型別／必填／說明；Required 的 yes/no → 是／否

## 新增術語（一般文件增量，2026-12-14）
- inert / not inert → 惰性／非惰性；actionability → 可操作性
- passkey → 通行金鑰；virtual authenticator → 虛擬驗證器；virtual WebAuthn credential → 虛擬 WebAuthn 憑證
- credentials → 憑證；HTTP Basic Authentication → HTTP 基本身份驗證
- idle timeout → 閒置逾時；idle suspension → 閒置暫停；inactivity monitoring → 閒置監控
- opt in / opt out → 選擇加入／選擇退出；browser archive → 瀏覽器封存檔
- reduced motion → 減少動態效果；forced colors → 強制色彩；contrast → 對比度；color scheme → 色彩配置
- Back/Forward Cache (BFCache) → 返回／前進快取；hydration → 水合
- network stack → 網路堆疊；request interception → 請求攔截；redirect → 重新導向
- prototype pollution → 原型污染；deprecated → 已棄用；layout selector → 版面配置選擇器
- auto-retrying assertions → 自動重試斷言；soft assertion → 軟性斷言
- asymmetric matcher → 非對稱比對器；generic matcher → 泛型比對器；matcher → 比對器
- constraint → 約束條件；template → 範本；seed test → 種子測試；test plan → 測試計畫
- test lock → 測試鎖；conditional retries → 條件式重試；retry strategy → 重試策略；test list → 測試清單
- component testing → 元件測試；class fields → 類別欄位；named capture group → 具名擷取群組
- local storage → 本機儲存；session storage → 工作階段儲存空間
- frame rate → 影格率；lossless / lossy → 無損／有損；observability → 可觀測性；interoperability → 互通性
- host-only cookie → 僅限主機的 cookie；named pipe → 具名管道；base class → 基底類別
- authorization → 授權；personal access token → 個人存取權杖；instance → 執行個體
- image tag → 映像檔標籤；base image → 基礎映像檔；launch options → 啟動選項
- user data directory → 使用者資料目錄；in-memory server → 記憶體內伺服器
- system dependency → 系統相依套件；thread-safe → 執行緒安全；soft assertion → 軟性斷言
- lifecycle events → 生命週期事件；freeze / thaw → 凍結／解凍；accessible description → 無障礙說明
- shortcut（API 簡寫）→ 簡寫；user-visible locator → 使用者可見的定位器
- worker-scoped / test-scoped fixture → 工作程序範圍／測試範圍的佈置
- client certificate → 用戶端憑證；trace / video modes → 追蹤模式／影片模式
- artifact collection → 成品收集；job-level timeout → 工作層級的逾時
- dedicated worker → 專用工作程序；content script → 內容腳本；payload stream → 酬載串流

## 新增術語（API 文件，2026-12-14）
- optional（參數標記）→ 選填；Added in vX → 新增於 vX；Added before vX → 新增於 vX 之前
- Usage / Arguments / Returns / Details → 使用方式／參數／傳回值／詳細說明；extends → 繼承自
- discouraged → 不建議使用；deprecated → 已棄用；truthy → 真值；no-op → 不執行任何動作
- garbage collection → 垃圾回收；circular references → 循環參照；memory leak → 記憶體洩漏
- selector engine → 選擇器引擎；strictness → 嚴格性；resilient locator → 韌性定位器
- frame locator → 框架定位器；main frame → 主框架；frame tree → 框架樹；WebSocket frame → 訊框
- text caret → 文字插入點；mask（截圖）→ 遮罩；padding box → 內距框；alt text → 替代文字
- accessible description → 無障礙說明；pseudo-element → 虛擬元素；indeterminate state → 不確定（混合）狀態
- case-insensitive match → 不區分大小寫的比對；normalize → 正規化；dispatch（事件）→ 派發；emit → 發出
- passphrase → 密碼片語；private key → 私密金鑰；certificate chain → 憑證鏈；relying party → 信賴方
- signature counter → 簽章計數器；seed（credential）→ 植入；ceremony（WebAuthn）→ 儀式
- partition key → 分割金鑰；origin private file system (OPFS) → 來源私有檔案系統；cookie jar → cookie 儲存區
- ephemeral context → 暫時性情境；persistent context → 持久瀏覽器情境；base URL → 基底 URL
- resource timing → 資源計時；redirect chain → 重新導向鏈；handshake → 交握；subprotocol → 子協定
- close code / reason → 關閉代碼／關閉原因；payload → 酬載；forbidden header → 禁止的標頭
- trace chunk → 追蹤區塊；HAR recording → HAR 錄製；overlay → 覆蓋層；chapter overlay → 章節覆蓋層
- action decoration → 動作裝飾；annotation（測試）→ 註釋，（影片動作）→ 標註
- suite → 測試套件；test case → 測試案例；named lock → 具名鎖；retry strategy → 重試策略
- logger → 記錄器；logger sink → 記錄器接收端；severity → 嚴重程度；event data → 事件資料
- callback → 回呼函式；constructor → 建構函式；dispose → 釋放；disposable → 可釋放物件
- content script → 內容腳本；init script → 初始化腳本；declarative shadow DOM → 宣告式 shadow DOM
- host element → 宿主元素；fine-grained keyboard events → 細粒度鍵盤事件
- web-first assertions → 網頁優先斷言；clock emulation → 時鐘模擬；fake timer → 假計時器
- tap → 輕點；swipe → 滑動；long tap → 長按；drag → 拖曳；touchscreen → 觸控螢幕
- virtual keyboard → 虛擬鍵盤；suggested filename → 建議檔案名稱；file extension → 檔案副檔名
- loopback interface → 迴路介面；bundled browser → 隨附瀏覽器；stock browsers → 原廠瀏覽器
- locale → 地區設定；user agent → 使用者代理程式；distribution channel → 發行頻道
- consequential action → 有重大影響的動作；untrusted input/content → 不受信任的輸入／內容
- input schema → 輸入結構描述；readable stream → 可讀串流；sanitize → 清理
- racy / race → 競態；fallback（route）→ 備援；graceful shutdown → 正常關閉

## 新增術語（1.66 同步，2026-12-17）
- conditional retries → 條件式重試；deferred retries → 延後重試；project-specific web server → 專案專屬的網頁伺服器
- locate only visible elements → 只定位可見的元素；browser profile → 瀏覽器設定檔；Blink mode → Blink 模式（保留原文）
- WebKit preferences → WebKit 偏好設定；initial preferences → 初始偏好設定；route handler → 路由處理器
- form-associated custom element → 與表單相關聯的自訂元素；associated label → 關聯標籤

## 新增術語（1.67 同步，2026-12-31）
- host name → 主機名稱；allowed hosts → 允許的主機；virtual machine → 虛擬機器
- declarative tool → 宣告式工具；register/unregister a tool → 註冊／取消註冊工具；frame detachment → 框架分離
- argument handle → 參數控制代碼（.NET 文件用引數控制代碼）；omit args → 省略參數
- compilation cache → 編譯快取；cookie storage → cookie 儲存區
