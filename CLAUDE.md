# Claude CLI test Development Guidelines

Auto-generated from all feature plans. Last updated: 2026-04-10

## Active Technologies
- TypeScript 5.x（前端） + next/font（Google Fonts 自託管） (002-finance-frontend-redesign)
- N/A（本功能不涉及資料儲存變更） (002-finance-frontend-redesign)



## Project Structure

```text
src/
tests/
```

## Commands

# Add commands for 

## Code Style

General: Follow standard conventions

## Recent Changes
- 002-finance-frontend-redesign: Added TypeScript 5.x（前端） + next/font（Google Fonts 自託管）



<!-- MANUAL ADDITIONS START -->

## 可用的設計指引 Skill

本專案的 `.claude/skills/frontend-design/SKILL.md` 提供了一份前端設計思考指引，**當你（Claude）處理任何涉及前端介面、視覺設計、互動模式的任務時，必須主動讀取這份檔案**。這是憲法 Principle VII「設計思考優先」的具體實踐。

**Skill 檔案位置**：`.claude/skills/frontend-design/SKILL.md`

**Skill 核心內容**：
- Design Thinking 流程（Purpose、Tone、Differentiation）
- 字型選擇原則（明確禁止 Inter、Roboto、Arial 等「generic AI-generated aesthetics」字型）
- 色彩理論（dominant colors with sharp accents 優於 evenly-distributed palettes）
- 動態設計要求（staggered reveals、meaningful transitions）
- 空間構圖（asymmetric layouts、intentional negative space）
- 背景層次（gradients、noise、geometric patterns，禁止 defaulting to solid colors）

**必須讀取的情境**（不限於以下，只要涉及設計決策就要讀）：
- 執行 `/speckit-plan` 時，若該功能涉及前端視覺或互動設計
- 執行 `/speckit-implement` 時，若任務涉及 CSS、元件視覺、字型、配色
- 使用者直接要求改造、優化、或重新設計任何前端頁面
- 建立新的前端元件或頁面

**A/B 測試驗證結果（2026-04-10）**：
在 002 finance-frontend-redesign 專案中實測過，有讀 skill 的版本（002b-with-skill）在以下面向明顯優於無讀 skill 的版本（002-finance-frontend-redesign）：
- 字型選擇：避開 Inter，改用 DM Serif Display 建立金融品牌感
- 個資頁設計：從「白色汪洋 + 漂浮卡片」改為「深藍 banner + overlap 卡片」
- 互動細節：登出按鈕從灰色方塊改為有品牌色、icon、hover 反轉的設計
- 品牌延續：全站統一的視覺語言，而非各頁面各自為政

完整對照見 commit `04aa177` 的 merge history。

## 已知專案慣例

**前端樣式方案**：CSS Modules + CSS Variables（透過 `frontend/src/shared/styles/tokens.css` 集中管理設計 token）。**不使用 Tailwind CSS**。新增元件時必須建立對應的 `.module.css` 檔案，禁止使用 inline styles。

**字型載入方式**：使用 `next/font/google` 自託管。目前載入的字型：
- Noto Sans TC（中文 body 字型，weight 400/600/700）
- DM Serif Display（英文 display 字型，weight 400）

**後端啟動埠號**：.NET 10 使用動態埠號 `5262`（非預設 5000），前端 CORS 白名單與 `NEXT_PUBLIC_API_URL` 都已設定對應。

**前端 fallback 埠號**：Next.js dev server 預設 3000，若被佔用會 fallback 到 3001。後端 CORS 同時允許兩個埠號。

<!-- MANUAL ADDITIONS END -->
