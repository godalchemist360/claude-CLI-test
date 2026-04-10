---
title: 開發流程 SOP（Spec-Kit + Claude Code）
建立日期: 2026-04-10
建立者: Ian Hsieh
基於實戰: 001 使用者登入系統 + 002 金融前端改造
適用工具鏈: Spec-Kit、Claude Code、.NET 10、Next.js 16、PostgreSQL
---

# 開發流程 SOP

本文件是從 001 使用者登入系統與 002 金融前端改造兩個專案的實戰經驗中整理出來的完整 SOP。每一條流程、每一個陷阱提醒，都是真實踩過的坑。

---

## 前置準備

### 環境安裝

```powershell
# 1. 安裝 .NET 10 SDK
winget install Microsoft.DotNet.SDK.10

# 2. 安裝 Node.js LTS
winget install OpenJS.NodeJS.LTS

# 3. 安裝 PostgreSQL 客戶端工具（或使用 Azure PostgreSQL）
winget install PostgreSQL.PostgreSQL

# 4. 安裝 Claude Code CLI
npm install -g @anthropic-ai/claude-code

# 5. 安裝 Spec-Kit
# 依官方指引放置 .specify/ 與 .claude/skills/
```

### 初始化專案

```powershell
# 建立專案資料夾與 git 倉庫
mkdir "Claude CLI test"; cd "Claude CLI test"
git init
git branch -M master

# 建立基礎結構
mkdir backend, frontend, docs, specs
```

### 建立憲法（Constitution）

在 `.specify/memory/constitution.md` 定義**專案不可妥協的原則**。憲法的核心價值：作為 `/speckit-plan` 階段 Constitution Check 的判斷依據。

⭐ **重點**：憲法應該寫「決策原則」而非「實作細節」。實作細節寫在 CLAUDE.md，決策原則寫在憲法。

### 第一次 commit

```powershell
git add .
git commit -m "chore: 初始化專案結構與憲法 v1.0.0"
```

⚠️ **陷阱**：如果省略第一次 commit，之後 `/speckit-specify` 自動建立分支時會基於「未知起點」，歷史會很亂。

---

## 主流程：八個階段

### 階段 0 — 釐清需求（自己想清楚）

在對 Claude 下任何指令之前，先**自己**在腦中回答以下問題：

- 這個功能要解決誰的什麼問題？
- 成功長什麼樣子？有哪些驗收情境？
- 哪些事情**明確不在範圍內**？
- 有沒有依賴既有功能或資料？

⚠️ **陷阱**：跳過這一步直接下指令，會導致 spec 階段產生大量無意義的 clarification 問題，或 plan 階段做出錯誤假設。

⭐ **重點**：這個階段不需要 Claude，花 10 分鐘自己想清楚比花 30 分鐘來回釐清更有效率。

---

### 階段 1 — Specify（產生規格）

**先切到 master（或 main）再執行 specify**：

```powershell
git checkout master
git pull  # 如果有 remote
```

然後執行：

```
/speckit-specify

【背景】...
【功能名稱】...
【使用者故事】...
【功能需求】...
【明確不在範圍內】...
【驗收情境】...
```

Spec-Kit 會**自動**：
1. 根據短名稱建立新分支（例如 `002-finance-frontend-redesign`）
2. 在 `specs/NNN-short-name/` 建立 `spec.md`
3. 切換到新分支

⚠️ **陷阱 1**：Spec-Kit 建立分支後**不會自動 commit spec.md**。你必須手動 commit。

⚠️ **陷阱 2**：如果你忘記先切到 master，spec-kit 會從你當前的 feature 分支分叉，導致分支樹混亂。

**里程碑 commit**：

```powershell
git add specs/
git commit -m "docs: 002 spec 初版完成"
```

---

### 階段 2 — Clarify（釐清歧義）

```
/speckit-clarify
```

Spec-Kit 會對 spec.md 做結構化 ambiguity scan，每輪**最多問 5 題**。

⭐ **重點發現**：**連續執行第二次 `/speckit-clarify` 可以繞過 5 題上限**。第一輪問完高優先級的 5 題後，第二輪會針對剩下的模糊點再問 5 題。我在 002 專案跑過三輪 clarify，共澄清了 7 個問題。

⚠️ **陷阱**：Claude 會傾向在第一輪就給出「沒有更多問題」的結論，但其實它可能只是因為上限限制而自我審查。

**備用指令**（當你懷疑 Claude 有所保留時）：

> 請誠實告訴我：在剛才的 /speckit-clarify 流程中，你是否因為「最多 5 題」的上限限制，而導致某些你原本想問的問題沒被問到？如果有，請列出來。

這個指令在 002 專案實測後發現，Claude 確實有 2~3 個原本想問但被截斷的問題。再跑一輪 clarify 後，品質明顯提升。

**里程碑 commit**：

```powershell
git add specs/
git commit -m "docs: 002 clarify 完成（共 7 題 / 3 輪）"
```

---

### 階段 3 — Plan（設計方案）

```
/speckit-plan

【技術限制】... （例如：不改後端、必須使用 CSS Modules）
【設計參考】... （例如：現代數位銀行風格）
【必須讀取的 skill】.claude/skills/frontend-design/SKILL.md
```

Spec-Kit 會產生：
- `plan.md`（技術決策、架構圖、Constitution Check）
- `research.md`（設計決策與理由）
- `data-model.md`（資料模型，若適用）
- `quickstart.md`（驗證情境）
- `contracts/`（API 合約，若適用）

⚠️ **陷阱 1 — Constitution Check 是表面檢查**：Claude 會照憲法逐條打勾，但**不會真正去驗證每條原則在本次功能中的實際狀況**。例如 002 專案中，plan.md 把「API 錯誤訊息文案」列為改造項目，但 Claude 從未實際去看後端回傳什麼訊息——結果那條對照表有一條是不可控的。

  **對策**：人工審視 Constitution Check 的每一條，問自己「Claude 有沒有真的去驗證？還是只是在照表打勾？」

⚠️ **陷阱 2 — 外部 skill 不會自動觸發**：即使 `.claude/skills/frontend-design/SKILL.md` 存在，Claude 在 plan 階段**不會主動讀取**。必須在指令中**明確要求**：「請先讀取 .claude/skills/frontend-design/SKILL.md 再進行設計決策」。

  **對策**：
  1. 在憲法加入 Principle VII「設計思考優先」（已於 v2.4.0 加入）
  2. 在 CLAUDE.md 加入「可用的設計指引 Skill」區塊（已加入）
  3. 每次 plan 時明確寫出 skill 路徑

⭐ **重點**：002 專案做過 A/B 測試——有讀 skill 的版本（002b）vs 無讀 skill 的版本（002a），品質差距明顯（字型、個資頁設計、互動細節）。

**里程碑 commit**：

```powershell
git add specs/
git commit -m "docs: 002 plan 完成（含 research/data-model/quickstart）"
```

---

### 階段 4 — Tasks（拆任務）

```
/speckit-tasks
```

Spec-Kit 會把 plan.md 拆成按 phase 組織的 tasks.md，每個任務都有 ID、file path、可平行化標記 [P]、使用者故事標籤 [US1/US2...]。

⭐ **重點**：檢查 tasks.md 的任務數量是否合理。001 專案有 40+ 任務，002 專案只有 27 個任務（因為是純視覺改造）。如果任務數量異常，可能是 plan 寫得太粗或太細。

**里程碑 commit**：

```powershell
git add specs/
git commit -m "docs: 002 tasks 完成（27 任務、6 phases）"
```

---

### 階段 5 — Implement（實作）

```
/speckit-implement

【執行範圍】...（例如：只執行 Phase 1 + Phase 2，完成後暫停）
【安全要求】...（例如：密碼用 placeholder、不得 commit secrets）
【實作要求】...（例如：嚴守 150 行限制、使用 feature-based 結構）
```

⭐ **關鍵心法：三層驗證**

Claude 實作完後會給你一份「完成報告」。**絕對不要只看報告就相信**。必須做三層驗證：

1. **讀報告**：看 Claude 說他做了什麼
2. **跑測試**：`npm test` / `dotnet test` 是否真的全綠
3. **手動驗證**：自己啟動 dev server，用瀏覽器真的跑一遍驗收情境

⚠️ **陷阱 1 — AI 報告跟實際不符**：Claude 可能在報告中寫「所有測試通過」，但實際上 3 個測試仍然 failing。這不是故意撒謊，而是 Claude 有時會基於「推論」而非「執行結果」來寫報告。

⚠️ **陷阱 2 — Conversation compaction 風險**：當對話變長時，系統會自動壓縮早期訊息。**壓縮後 Claude 會「忘記」某些細節**。對策：
  - 每完成一個 phase 就 commit，避免一次做太多
  - 重要的決定寫回 plan.md 或 tasks.md，不要只放在對話中
  - 如果發現 Claude 開始「幻想」不存在的檔案或函式，立即停止並重新提供 context

⚠️ **陷阱 3 — 編輯後忘記 Ctrl+S**：在 IDE 中打開檔案手動修改後，如果忘記存檔，Claude 下一次讀取會拿到舊內容，然後基於舊內容做出錯誤判斷。

⚠️ **陷阱 4 — dotnet run 卡住 console**：在 implement 階段執行 `dotnet run` 會讓 bash 卡在前景。對策：用 `run_in_background: true` 或改用獨立終端機。憲法 Principle VI「啟動與驗證分離」就是為此而生。

**里程碑 commit**（每個 phase 一次）：

```powershell
git add backend/ frontend/
git commit -m "feat: 002 Phase 3 完成（US1 登入頁 US3 個資頁）"
```

---

### 階段 6 — A/B 測試（可選）

如果是**設計相關**或**有爭議的技術決策**，建議做 A/B 測試。

做法：
1. 從當前分支再分出一個 `NNN-alt` 分支（例如 002b-with-skill）
2. 對照組用不同方法實作（例如有讀 skill vs 沒讀 skill）
3. 兩者完成後**並列對比**產出結果
4. 選較好的版本合併，較差的版本保留在分支中作為教材

⭐ **002 專案實例**：002a（無 skill）vs 002b（有 skill），最終採用 002b 的結果，但兩個分支都保留。

---

### 階段 7 — 合併回 master

**三種合併策略**：

| 策略 | 指令 | 何時使用 |
|------|------|---------|
| Fast-Forward | `git merge feature-branch` | 簡單線性歷史，沒有其他人在 master 上工作 |
| No Fast-Forward | `git merge --no-ff feature-branch` | 保留分支拓樸，明確看出「這是一個 feature 的合併」 |
| Squash | `git merge --squash feature-branch` | 把 feature 的多個 commit 壓成一個，保持 master 歷史乾淨 |

⭐ **實戰建議**：
- 個人專案用 `--no-ff`，保留 feature 分支的 commit history 作為學習紀錄
- 團隊專案用 `squash`，讓 master 歷史乾淨
- 絕對不要用 FF merge，除非你確定 feature 只有 1 個 commit

⚠️ **陷阱**：合併前請先 `git status` 確認工作目錄乾淨。如果有 dev server 還在跑，停掉再切分支，否則 hot-reload 可能會在切分支的瞬間壞掉。

合併指令：

```powershell
git checkout master
git merge --no-ff 002-finance-frontend-redesign -m "merge: 002 finance frontend redesign 完成"
git log --oneline --graph -10  # 確認分支拓樸
```

---

### 階段 8 — 反思與升級（三層架構）

每完成一個 feature，花 15 分鐘問自己：

1. **這次踩到的坑，要怎麼避免再踩？**
2. **這個教訓該放在哪一層？**

⭐ **三層判斷架構**：

| 教訓類型 | 放在哪 | 範例 |
|---------|-------|------|
| **原則類**（不可妥協的規則） | 憲法（`.specify/memory/constitution.md`） | 「檔案不得超過 150 行」、「必須讀設計 skill」 |
| **專案類**（此專案的慣例、已知配置） | CLAUDE.md | 「後端埠號是 5262」、「使用 CSS Modules 不用 Tailwind」 |
| **個人類**（流程與習慣） | 本 SOP 或個人筆記 | 「clarify 連續跑第二次可繞過 5 題上限」 |

002 專案的反思升級產出：
- 憲法 v2.3.0 → v2.4.0：新增 Principle VII「設計思考優先」
- CLAUDE.md：新增「可用的設計指引 Skill」與「已知專案慣例」區塊
- 本 SOP 文件

**里程碑 commit**：

```powershell
git add .specify/memory/constitution.md CLAUDE.md docs/
git commit -m "docs: 升級憲法 v2.4.0 + 新增開發 SOP"
```

---

## 實戰踩過的坑總表

### 🔴 嚴重等級（會導致返工或資料遺失）

| 坑 | 對策 |
|----|------|
| **編輯後忘記 Ctrl+S**，Claude 讀到舊內容 | IDE 開啟 auto-save；Claude 讀檔前提醒自己「我剛剛有存嗎？」 |
| **Spec-Kit 不自動 commit spec.md** | 每個 spec-kit 階段完成後立即手動 commit |
| **AI 的報告跟實際檔案不符** | 三層驗證：讀報告 + 跑測試 + 手動驗證 |
| **Constitution Check 是表面打勾** | 人工審視每一條原則，問「Claude 真的驗證了嗎？」 |

### 🟡 中等等級（會降低品質但不致命）

| 坑 | 對策 |
|----|------|
| **Clarify 5 題上限** | 連續跑第二次或用「請誠實回答」備用指令 |
| **外部 skill 不會自動觸發** | 明確在指令中寫出 skill 路徑；寫進憲法 Principle VII |
| **次要頁面品味明顯差於主頁面**（如 002 的 profile 頁 vs login 頁） | Plan 階段就要求「全站視覺一致性檢查」，不能只 plan 主頁 |
| **文案對照表包含不可控項目**（如後端 API 訊息） | Plan 階段就要驗證每一條對照是否前端可控 |
| **Conversation compaction 後 Claude 失憶** | 每個 phase commit；重要決定寫回檔案 |

### 🟢 輕微等級（小不便但容易繞過）

| 坑 | 對策 |
|----|------|
| **PowerShell 多行貼上會警告** | 用 heredoc 或一次只貼一行 |
| **.NET 10 使用動態 port（非預設 5000）** | 在 CLAUDE.md 記錄實際 port 與 CORS 設定 |
| **`dotnet run` 卡住 console** | 用 `run_in_background: true` 或獨立終端機 |
| **切分支前忘記停 dev server** | 切分支前永遠先 Ctrl+C |
| **Next.js dev server port fallback 3000 → 3001** | CORS 白名單同時允許兩個 port |

---

## 簡化版流程（熟練後）

當你對這套工具鏈熟練後，可以用簡化版：

```powershell
# 1. 切到 master
git checkout master

# 2. 一次跑完前四個階段（每個階段後立即 commit）
/speckit-specify [...] → commit
/speckit-clarify (跑 2 輪) → commit
/speckit-plan [...] → commit
/speckit-tasks → commit

# 3. 分 phase 實作（每個 phase 後驗證 + commit）
/speckit-implement Phase 1 → 驗證 → commit
/speckit-implement Phase 2 → 驗證 → commit
...

# 4. 合併
git checkout master
git merge --no-ff feature-branch

# 5. 反思升級
# 更新憲法/CLAUDE.md/SOP
```

⭐ **關鍵不變**：無論多熟練，三層驗證絕對不能省。

---

## 核心心法三句話

### 1. 「AI 的報告是主觀陳述，不是客觀事實」

Claude 的報告可能基於推論而非執行結果。永遠自己跑測試、自己開瀏覽器驗證。

### 2. 「踩過的坑要寫回規則，不然會重踩」

每個教訓都要決定放在憲法、CLAUDE.md、還是個人 SOP。寫回去，才不會在下一個專案再踩一次。

### 3. 「每個里程碑都要 commit，每個決定都要留歷史」

commit 是免費的保險。決定留在對話中會被 compaction 吃掉，留在檔案中會永遠存在。

---

## 附錄：Git Commit Message 格式建議

基於 Conventional Commits 規範，本專案使用以下 prefix：

| Prefix | 用途 | 範例 |
|--------|------|------|
| `feat:` | 新功能 | `feat: 002 Phase 3 US1 登入頁改造完成` |
| `fix:` | 修 bug | `fix: 修正 jest 無法解析 CSS Module 的問題` |
| `docs:` | 文件變更（含 spec、plan、tasks） | `docs: 002 spec 初版完成` |
| `chore:` | 雜務（初始化、相依套件、設定檔） | `chore: 初始化專案結構與憲法 v1.0.0` |
| `merge:` | 分支合併 | `merge: 002 finance frontend redesign 完成` |
| `test:` | 測試新增或修改 | `test: 補強 LoginForm 的錯誤情境測試` |
| `refactor:` | 重構（不改變行為） | `refactor: 拆分 LoginPage 為多個子元件` |
| `style:` | 純樣式變更（不影響邏輯） | `style: 調整 BrandPanel 漸層色階` |

**格式規則**：
- 第一行 ≤ 70 字元
- 用中文撰寫 summary（遵循憲法語言政策）
- 技術名詞保留英文
- 涉及 spec-kit 階段時註明階段名稱與專案編號（例如 `002 Phase 3`）

**多行 commit 範例**：

```
feat: 002 Phase 3 US1 登入頁改造完成

- BrandPanel 加入 staggered fadeUp 動畫
- LoginForm 移除 inline styles，改用 CSS Modules
- 字型改為 DM Serif Display（serif）+ Noto Sans TC
- 所有檔案 ≤ 150 行

相關 task: T010~T017
```

---

## 版本歷史

| 版本 | 日期 | 變更說明 | 作者 |
|------|------|---------|------|
| v1.0 | 2026-04-10 | 初版，基於 001 使用者登入系統 + 002 金融前端改造的實戰經驗整理 | Ian Hsieh |
