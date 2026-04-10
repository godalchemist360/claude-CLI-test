# Tasks: 金融機構前端介面改造（Finance Frontend Redesign）

**Input**: Design documents from `/specs/002-finance-frontend-redesign/`
**Prerequisites**: plan.md, spec.md, research.md, data-model.md, quickstart.md

**Tests**: 本功能為純視覺改造，不新增業務邏輯，因此不新增測試任務。
既有 Jest 測試必須持續通過（在 Polish 階段驗證）。

**Organization**: 任務按使用者故事分組，US2（設計系統）為基礎建設，
其他故事依賴其完成後才能開始。

## Format: `[ID] [P?] [Story] Description`

- **[P]**: 可平行執行（不同檔案、無依賴）
- **[Story]**: 對應的使用者故事（US1~US6）
- 所有路徑相對於 `frontend/`

---

## Phase 1: Setup（樣式基礎建設）

**Purpose**: 建立設計系統的目錄結構與 CSS 變數基礎

- [x] T001 建立共用元件目錄 `frontend/src/shared/components/`
- [x] T002 建立共用樣式目錄 `frontend/src/shared/styles/`
- [x] T003 建立設計系統 token 定義檔 `frontend/src/shared/styles/tokens.css`，定義所有 CSS 變數（色彩系統：主色 #1e3a5f、輔助色 #c9a84c、語意色、中性色階 50~900；字型階層：heading-xl/lg/md、body/body-sm/caption；間距系統：4/8/12/16/24/32/48/64px；陰影層級：sm/md/lg）
- [x] T004 更新 `frontend/app/globals.css`，移除現有 dark mode 設定，import tokens.css，設定全域基礎樣式（body 字型、背景色、前景色使用設計系統變數）

---

## Phase 2: Foundational — US2 設計系統與全站基礎元件（P1）

**Purpose**: 建立所有頁面共用的基礎元件與字型設定。此階段完成後，
使用者故事的頁面改造才能開始。

**⚠️ CRITICAL**: Phase 3 以後的任務必須在此階段完成後才能開始。

- [x] T005 [US2] 更新 `frontend/app/layout.tsx`：將 Geist/Geist_Mono 字型替換為 Noto Sans TC + Inter（使用 next/font/google），更新 metadata title 為「富盛金融 Prospera Finance」，更新 description 為「值得信賴的數位金融服務」
- [x] T006 [P] [US2] 建立頁首元件 `frontend/src/shared/components/Header.tsx`，支援兩種模式：極簡模式（僅品牌名稱「富盛金融 Prospera Finance」）與完整模式（品牌名稱 + 登出按鈕），透過 props 切換
- [x] T007 [P] [US2] 建立頁首樣式 `frontend/src/shared/components/Header.module.css`，使用設計系統 token
- [x] T008 [P] [US2] 建立頁尾元件 `frontend/src/shared/components/Footer.tsx`，包含版權聲明「© 2026 富盛金融 Prospera Finance」
- [x] T009 [P] [US2] 建立頁尾樣式 `frontend/src/shared/components/Footer.module.css`，使用設計系統 token

**Checkpoint**: 設計系統 token 已定義、字型已載入、Header/Footer 元件已就緒。後續頁面改造可開始。

---

## Phase 3: US1 — 金融級登入頁視覺體驗（P1）🎯 MVP

**Goal**: 將登入頁改造為左右分割佈局，左側品牌視覺區 + 右側登入
表單，傳達金融機構的專業感與安全感。

**Independent Test**: 開啟 /login，確認左右分割佈局、品牌識別區塊、
安全聲明、專業配色，可在 3 秒內辨識為金融機構登入頁。

### 新增元件

- [x] T010 [P] [US1] 建立品牌視覺區元件 `frontend/src/shared/components/BrandPanel.tsx`，包含品牌標誌占位符（純 CSS 圖形）、品牌名稱「富盛金融 Prospera Finance」、品牌標語「值得信賴的數位金融服務」，深藍漸層背景
- [x] T011 [P] [US1] 建立品牌視覺區樣式 `frontend/src/shared/components/BrandPanel.module.css`
- [x] T012 [P] [US1] 建立安全信任標記元件 `frontend/src/shared/components/SecurityBadge.tsx`，包含 CSS 盾牌圖示 + 文字「您的連線受到加密保護」
- [x] T013 [P] [US1] 建立安全信任標記樣式 `frontend/src/shared/components/SecurityBadge.module.css`

### 登入表單改造

- [x] T014 [US1] 建立登入表單樣式 `frontend/src/features/auth/components/LoginForm.module.css`，包含表單容器、輸入框（含 focus 偽類）、按鈕（含 hover/active 偽類）、錯誤訊息樣式，全部使用設計系統 token
- [x] T015 [US1] 改造 `frontend/src/features/auth/components/LoginForm.tsx`：移除所有 inline styles 常數，改用 CSS Modules import；更新按鈕文字為「安全登入」、載入中文字為「驗證中，請稍候...」；更新欄位標籤為「電子郵件地址」與「帳戶密碼」；在表單底部加入 SecurityBadge 元件

### 登入頁面改造

- [x] T016 [US1] 建立登入頁樣式 `frontend/app/login/page.module.css`，包含左右分割佈局（左 45% / 右 55%）、右側表單區置中、頁面標題「帳戶登入」樣式
- [x] T017 [US1] 改造 `frontend/app/login/page.tsx`：移除所有 inline styles；改為左右分割佈局（左側 BrandPanel + 右側登入表單區）；加入極簡模式 Header 與 Footer；更新標題為「帳戶登入」；更新載入中文字為「系統載入中，請稍候...」

**Checkpoint**: 登入頁視覺改造完成，應呈現金融機構等級的專業登入頁面。

---

## Phase 4: US3 — 金融級個人資料頁視覺體驗（P2）

**Goal**: 將個人資料頁的視覺風格與登入頁統一，延續品牌體驗。

**Independent Test**: 登入後訪問 /profile，確認視覺風格（配色、字型、
間距）與登入頁一致，包含完整頁首（品牌名稱 + 登出按鈕）與共用頁尾。

- [x] T018 [P] [US3] 建立個人資料卡樣式 `frontend/src/features/auth/components/ProfileCard.module.css`，包含卡片容器（陰影、圓角）、欄位標籤與值的排版、分隔線，全部使用設計系統 token
- [x] T019 [US3] 改造 `frontend/src/features/auth/components/ProfileCard.tsx`：移除所有 inline styles 常數，改用 CSS Modules import；更新標籤文字為「電子郵件地址」與「帳戶建立日期」；更新載入中文字為「系統載入中，請稍候...」
- [x] T020 [P] [US3] 建立個人資料頁樣式 `frontend/app/profile/page.module.css`，使用設計系統 token
- [x] T021 [US3] 改造 `frontend/app/profile/page.tsx`：移除所有 inline styles；加入完整模式 Header（含登出按鈕）與 Footer；更新標題為「帳戶資訊」

**Checkpoint**: 個人資料頁視覺改造完成，風格與登入頁一致。

---

## Phase 5: US4 — 專業語調文案調整（P2）

**Goal**: 將所有使用者面對的文案調整為符合金融業語調的繁體中文。

**Independent Test**: 在登入頁觸發各種錯誤情境，確認所有訊息語調
專業且清楚。

- [x] T022 [US4] 更新 `frontend/src/features/auth/validation/loginValidation.ts` 錯誤訊息：「請輸入電子郵件」→「請輸入您的電子郵件地址」、「電子郵件格式錯誤」→「請輸入有效的電子郵件地址」、「請輸入密碼」→「請輸入您的帳戶密碼」
- [x] T023 [US4] 更新 `frontend/src/features/auth/hooks/useLogin.ts` 錯誤訊息：「登入失敗，請稍後再試」→「登入驗證未通過，請確認您的帳號資訊後重試」

**Checkpoint**: 所有文案已更新為金融業語調。

---

## Phase 6: Polish — US5 跨瀏覽器一致性 + US6 既有功能保障

**Purpose**: 驗證跨瀏覽器一致性與既有功能完整性。

- [x] T024 [US6] 執行既有前端 Jest 測試（`cd frontend && npm test`），確認所有測試通過，功能未受改造影響
- [ ] T025 [US5] 跨瀏覽器視覺驗證：在 Chrome、Firefox、Edge、Safari 開啟 /login 與 /profile，確認配色、字型、版面呈現一致
- [ ] T026 執行 quickstart.md 中的 5 個驗證情境，確認所有情境通過
- [x] T027 程式碼清理：確認所有新增檔案不超過 150 行、無未使用的 import、無殘留 inline styles

---

## Dependencies & Execution Order

### Phase Dependencies

- **Phase 1 (Setup)**: 無依賴 — 可立即開始
- **Phase 2 (Foundational/US2)**: 依賴 Phase 1 完成 — **阻塞所有使用者故事**
- **Phase 3 (US1)**: 依賴 Phase 2 完成
- **Phase 4 (US3)**: 依賴 Phase 2 完成；可與 Phase 3 平行
- **Phase 5 (US4)**: 依賴 Phase 3 + Phase 4（文案嵌在元件中）
- **Phase 6 (Polish)**: 依賴所有前述 Phase 完成

### User Story Dependencies

- **US2（設計系統）**: 基礎建設，無依賴其他故事
- **US1（登入頁）**: 依賴 US2 的 token + Header/Footer
- **US3（個人資料頁）**: 依賴 US2 的 token + Header/Footer；可與 US1 平行
- **US4（文案調整）**: 依賴 US1 + US3（文案在改造後的元件中調整）
- **US5（跨瀏覽器）**: 依賴 US1 + US3 + US4 完成後驗證
- **US6（功能保障）**: 貫穿全程，在 Polish 階段最終驗證

### Within Each User Story

- CSS Module 檔案先於對應的 TSX 元件改造
- 新元件先於使用它的頁面
- 頁面改造在所有子元件就緒後進行

### Parallel Opportunities

- T006 + T007 + T008 + T009（Header/Footer 元件與樣式，4 檔案平行）
- T010 + T011 + T012 + T013（BrandPanel/SecurityBadge 元件與樣式，4 檔案平行）
- T018 + T020（ProfileCard 樣式 + 頁面樣式平行）
- Phase 3 (US1) 與 Phase 4 (US3) 可平行執行

---

## Parallel Example: Phase 3 (US1)

```text
# 先平行建立 4 個新元件（不同檔案、無依賴）：
T010: BrandPanel.tsx
T011: BrandPanel.module.css
T012: SecurityBadge.tsx
T013: SecurityBadge.module.css

# 接著建立表單樣式，再改造表單元件：
T014: LoginForm.module.css
T015: LoginForm.tsx（依賴 T014 + T012）

# 最後建立頁面樣式，再改造頁面：
T016: login/page.module.css
T017: login/page.tsx（依賴 T010 + T015 + T016）
```

---

## Implementation Strategy

### MVP First（US2 + US1）

1. 完成 Phase 1: Setup（T001~T004）
2. 完成 Phase 2: Foundational/US2（T005~T009）
3. 完成 Phase 3: US1 登入頁改造（T010~T017）
4. **暫停驗證**: 開啟 /login 確認視覺改造效果
5. 此時已可展示 MVP 給利害關係人

### Incremental Delivery

1. Setup + Foundational → 設計系統就緒
2. US1 登入頁 → 可獨立展示 → MVP!
3. US3 個人資料頁 → 品牌一致性延伸
4. US4 文案調整 → 語調統一
5. US5 + US6 驗證 → 品質保障

---

## Notes

- [P] 標記 = 不同檔案、無依賴，可平行執行
- [Story] 標籤對應 spec.md 中的使用者故事
- 本功能不新增業務邏輯，因此不新增測試任務
- 既有 Jest 測試必須在 Phase 6 驗證通過
- 每個任務完成後應標記為 [x]
- 所有新建檔案必須遵守 150 行限制（憲法 Principle V）
