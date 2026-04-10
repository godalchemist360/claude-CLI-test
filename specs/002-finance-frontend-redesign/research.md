# 研究文件：金融機構前端介面改造

**Branch**: `002-finance-frontend-redesign` | **Date**: 2026-04-10

## 決策 1：CSS 實作方式

**決策**: CSS 變數（Custom Properties）定義全域 design tokens，
搭配 CSS Modules（.module.css）實現元件級樣式隔離。

**理由**:
- CSS 變數支援跨元件繼承、動態切換、以及 :root 層級的全域 token
  管理，是建立設計系統的標準做法。
- CSS Modules 是 Next.js 原生支援的方案，不需額外安裝依賴。
- CSS Modules 自動產生唯一的 class 名稱，避免全域命名衝突。
- 支援 hover / focus / active 等偽類，是 inline styles 無法做到的。

**替代方案**:
- **維持 inline styles**: 無法支援偽類與 CSS 變數繼承，不適合
  設計系統。排除。
- **CSS-in-JS (styled-components / emotion)**: 需額外依賴，
  在 React 19 Server Components 環境下有相容性風險。排除。
- **Tailwind CSS**: 專案初始化時已選擇 --no-tailwind。排除。

## 決策 2：字型策略

**決策**: 使用 Next.js 內建的 `next/font/google` 載入 Noto Sans TC
（繁體中文主體字型）與 Inter（英文/數字字型）。

**理由**:
- `next/font` 在建構時自動下載字型並自託管，零外部 CDN 請求。
- 消除了 FOUT（Flash of Unstyled Text）與 CLS 問題。
- Noto Sans TC 是 Google 提供的高品質開源繁體中文無襯線字型，
  字元覆蓋完整，適合金融業正式場景。
- Inter 是現代 UI 設計中最常用的英文無襯線字型，具備優秀的
  數字排版特性（等寬數字、表格數字等）。

**替代方案**:
- **系統字型堆疊 (system-ui, "Microsoft JhengHei")**: 零成本但
  視覺精緻度不足，且不同作業系統呈現差異大。排除。
- **手動自託管字型檔**: 與 next/font 效果相同但需手動管理。
  next/font 更方便，排除手動方案。

**注意**: 現有 layout.tsx 已使用 `next/font/google` 載入 Geist 與
Geist_Mono。改造時將替換為 Noto Sans TC 與 Inter。

## 決策 3：設計風格方向

**決策**: 採用「現代數位銀行風格」，以乾淨明亮、大量留白、漸層
點綴為視覺特徵。

**理由**:
- 類似 Line Bank、Richart（台新銀行 Richart）的設計語言，是
  台灣市場使用者最熟悉的數位金融視覺風格。
- 明亮配色 + 深藍主色兼顧專業感與親近感，適合金融機構。
- 大量留白降低視覺壓力，提升表單填寫的專注度。
- 純 CSS 即可實現（漸層背景、圓角、陰影），不需外部素材。

**替代方案**:
- **傳統穩重風格**: 深色系 + 襯線字型，偏向傳統銀行官網。
  可能讓年輕使用者感到過時。排除。
- **投資平台風格**: 深色主題 + 數據儀表板感。偏離登入/個人
  資料頁的簡潔需求。排除。

## 決策 4：色彩系統

**決策**: 以深藍 (#1e3a5f) 為主色，金色 (#c9a84c) 為輔助色。

**理由**:
- 深藍是金融業最常見的品牌色，傳達信任、穩定、專業。
- 金色作為輔助色傳達尊貴、高端感，常見於銀行品牌（如永豐銀行、
  國泰世華）。
- 深藍 + 金色的組合在金融業有強烈的行業聯想。
- 語意色採用業界標準（綠色成功、紅色錯誤、琥珀警告、藍色資訊），
  與主色保持足夠對比度。

## 決策 5：登入頁佈局

**決策**: 左右分割佈局，左側 45% 為品牌視覺區，右側 55% 為登入
表單區。

**理由**:
- 左右分割是現代數位銀行登入頁的主流設計（如 N26、Revolut、
  Line Bank）。
- 左側提供品牌曝光空間，強化信任感與品牌識別。
- 右側表單區保持專注，不受品牌視覺干擾。
- 純 CSS flexbox 即可實現，不需複雜的佈局框架。

## 決策 6：元件拆分策略

**決策**: 新增 4 個共用元件（Header、Footer、BrandPanel、
SecurityBadge），修改 4 個既有元件（LoginForm、ProfileCard、
login/page、profile/page），更新 2 個全站檔案（layout.tsx、
globals.css）。

**理由**:
- 符合憲法 Principle V 模組化原則：每個元件職責單一，不超過
  150 行。
- Header 支援兩種模式（極簡/完整），透過 props 切換，避免
  重複程式碼。
- BrandPanel 僅登入頁使用，獨立為元件便於後續維護或替換。
- SecurityBadge 語義明確，可在其他頁面複用。
