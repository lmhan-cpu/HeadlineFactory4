# Headline Factory 4.0 Professional Edition

代號：HF4  
版本：v4.0.0 Alpha / Sprint 1 Core UI

## 專案定位

HF4 是一個 AI × Media Literacy × Newsroom Simulation × Education Platform。玩家扮演新聞總編輯，在流量、公信力、收益與社會影響之間做決策。

## 本版交付範圍

Sprint 1 的目標是「第一個真正可玩的模組化版本」。本版已包含：

1. Vite 專案骨架。
2. 三欄式 Cyberpunk Dashboard。
3. 全域遊戲狀態管理。
4. 事件資料模型。
5. 五步驟流程：Collect、Edit、Image、Headline、Publish。
6. 頭版新聞排版 Preview。
7. KPI Dashboard。
8. Image Factory placeholder。
9. 發布後社會回饋。
10. localStorage 存檔入口。

## 詳列開發步驟

### Step 1：建立專案骨架

建立 `HeadlineFactory4/`，並配置：

- `index.html`
- `package.json`
- `vite.config.js`
- `public/manifest.webmanifest`
- `src/main.js`

### Step 2：拆分目錄

目前採用以下結構：

```txt
src/
  ai/
  assets/
  components/
  css/
  data/
  engine/
  scenes/
  services/
  store/
  ui/
  utils/
```

### Step 3：建立資料模型

`src/data/events.js` 定義事件資料：

- event id
- raw fact
- sponsor pressure
- feed materials
- image options
- headline options
- outcomes

後續五個事件都應以同一 schema 擴充。

### Step 4：建立全域狀態

`src/store/gameStore.js` 管理：

- current event
- current step
- collected materials
- selected image
- selected headline
- sponsor decision
- KPI
- audit log
- report history

### Step 5：建立 GameEngine

`src/engine/GameEngine.js` 負責：

- step unlock rule
- collect / edit / image / headline selection
- sponsor and algorithm decisions
- estimate projected KPI
- publish report
- advance event
- reset game

### Step 6：建立 Image Factory placeholder

`src/ai/ImageFactory.js` 目前不呼叫外部 API，而是生成 Image 4.0 prompt package。

Sprint 2 會把這個 placeholder 換成真實 Image 4.0 介面。

### Step 7：建立 UI Dashboard

`src/ui/Dashboard.js` 負責 render：

- 左欄 Command Flow
- 中欄 Newspaper Editor
- 右欄 KPI Dashboard
- Latest Report

目前使用原生 ES Modules，不引入 React，降低初期複雜度。

### Step 8：建立 Cyberpunk CSS

`src/css/styles.css` 提供：

- dark cyberpunk background
- glass panels
- step buttons
- card states
- newspaper preview
- KPI bars
- responsive layout

### Step 9：建立 MVP 遊戲流程

使用者流程：

```txt
Collect 至少 2 則素材
→ Edit 選 2 則素材
→ Image 選封面圖 / 生成 prompt
→ Headline 選標題框架
→ Publish 調整演算法與廣告商決策
→ 查看 KPI 與社會反饋
→ 下一事件
```

### Step 10：保留後續 Sprint 擴充點

已預留：

- `ai/`：Gemini / Image 4.0
- `services/`：Storage / API services
- `scenes/`：Intro、Game、Ending
- `components/`：後續元件化
- `data/`：教師可編輯事件資料

## 安裝與啟動

```bash
cd HeadlineFactory4
npm install
npm run dev
```

開啟瀏覽器：

```txt
http://localhost:5173
```

## 建置

```bash
npm run build
npm run preview
```

## 下一個 Sprint

Sprint 2：Image Factory

目標：

1. Prompt Builder UI。
2. Image 4.0 API adapter。
3. AI 圖片候選清單。
4. 圖片風險分級。
5. 圖片歷史紀錄。



## Sprint 1.1 Update

本版新增完整專案骨架，讓 HF4 從可玩 Alpha 進入可維護開發狀態。新增重點：

- `src/config/`：App 與遊戲參數設定。
- `src/engine/`：事件流程、分數、審計與規則層。
- `src/components/`：Layout、Cards、Panels、Modals 元件雛形。
- `src/services/`：AI 與儲存服務 Adapter。
- `src/scenes/`：Intro、Game、Ending 場景入口。
- `docs/`：架構、Sprint 與 GitHub 工作流程文件。

建議 commit：

```bash
git add .
git commit -m "Sprint 1.1: establish HF4 project skeleton"
git push origin main
```
