# Angular Signal 練習專案 🚀

這是一個專為學習 **Angular Signals** 設計的漸進式練習專案。透過 5 個 Level 的 TODO 任務，你將從基礎到進階逐步掌握 Signal 的核心概念。

## 📦 環境設置

```bash
# 安裝依賴
npm install

# 啟動開發伺服器
npm start

# 啟動 proxy server (另開 terminal)
cd proxy-server && node index.js
```

開啟瀏覽器前往 `http://localhost:4200`

## 🎯 學習路徑總覽

| Level | 主題                      | 檔案                                 | 學習重點                                 |
| ----- | ------------------------- | ------------------------------------ | ---------------------------------------- |
| 1     | Signal 基礎               | `layout.service.ts`                  | `signal()`, `.set()`, `.asReadonly()`    |
| 2     | Component Signal          | `app.ts`, `app.html`                 | `inject()`, `effect()`, Template 語法    |
| 3     | Input & Computed          | `symbol-card.ts`, `symbol-card.html` | `input()`, `computed()`                  |
| 4     | toSignal & Computed Chain | `home.ts`, `home.html`               | `toSignal()`, 多層 `computed()`, spinner |
| 5     | RxJS 互轉 & model         | `home.ts`, `home.html`               | `toObservable()`, `model()` 雙向綁定     |

---

## 🟢 Level 1: Signal 基礎 - 建立與封裝

**檔案：** `src/app/core/services/layout/layout.service.ts`

### 學習目標

- 使用 `signal()` 建立響應式狀態
- 使用 `.asReadonly()` 封裝 Signal，防止外部直接修改
- 使用 `.set()` 方法更新 Signal 值

### 任務清單

- [ ] **TODO 1-1:** 建立私有 `_spinner` Signal，初始值為 `false`
- [ ] **TODO 1-2:** 建立公開的 `spinner` readonly Signal
- [ ] **TODO 1-3:** 實作 `showSpinner()` 方法，將 spinner 設為 `true`
- [ ] **TODO 1-4:** 實作 `hideSpinner()` 方法，將 spinner 設為 `false`

### 關鍵概念

```typescript
// 建立 Signal
private _spinner = signal<boolean>(false);

// 封裝為 readonly（外部只能讀取，不能修改）
spinner = this._spinner.asReadonly();

// 更新 Signal 值
this._spinner.set(true);
```

---

## 🟡 Level 2: Component 中使用 Signal

**檔案：** `src/app/app.ts`, `src/app/app.html`

### 學習目標

- 在 Component 中建立 `signal()` 儲存本地狀態
- 使用 `inject()` 注入 Service 並取得其 Signal
- 使用 `effect()` 監聽 Signal 變化並執行副作用
- 在 Template 中使用 `signal()` 語法讀取值

### 任務清單

- [ ] **TODO 2-1:** 建立 `title` Signal 儲存頁面標題
- [ ] **TODO 2-2:** 注入 `LayoutService`
- [ ] **TODO 2-3:** 取得 Service 的 `spinner` Signal
- [ ] **TODO 2-4:** 使用 `effect()` 監聽 spinner 變化並輸出 log
- [ ] **TODO 2-5:** 在 Template 中使用 `{{ title() }}` 顯示標題
- [ ] **TODO 2-6:** 使用 `@if (spinner())` 條件渲染 spinner

### 關鍵概念

```typescript
// Component 中的 Signal
protected readonly title = signal('Crypto Dashboard');

// 注入 Service
layoutService = inject(LayoutService);
spinner = this.layoutService.spinner;

// effect() - 監聽 Signal 變化
effect(() => {
  console.log('Spinner 狀態變化:', this.spinner());
});
```

```html
<!-- Template 中讀取 Signal -->
<h1>{{ title() }}</h1>

<!-- 條件渲染 -->
@if (spinner()) {
<mat-spinner></mat-spinner>
}
```

---

## 🟠 Level 3: Signal Input 與 Computed

**檔案：** `src/app/component/symbol-card/symbol-card.ts`, `symbol-card.html`

### 學習目標

- 使用 `input()` 取代傳統 `@Input()` 裝飾器
- 使用 `computed()` 建立派生狀態（根據其他 Signal 計算而來的值）

### 任務清單

- [ ] **TODO 3-1:** 使用 `input()` 建立 Symbol 輸入 Signal
- [ ] **TODO 3-2:** 使用 `computed()` 建立 `isDisabled` 派生狀態
- [ ] **TODO 3-3:** 在 Template 中使用 `[class.disable]="isDisabled()"` 和 `{{ symbol().symbol }}`

### 關鍵概念

```typescript
// Signal-based Input (Angular 17+)
symbol = input<SymbolCardView>({ symbol: 'BTC', status: 'BREAK', price: 0 });

// Computed - 自動追蹤依賴並重新計算
isDisabled = computed(() => this.symbol().status !== SYMBOL_STATUS.TRADING);
```

```html
<!-- 使用 computed 做樣式綁定 -->
<div class="card" [class.disable]="isDisabled()">
  <div>{{ symbol().symbol }}</div>
</div>
```

---

## 🔴 Level 4: toSignal 與 Computed Chain

**檔案：** `src/app/page/home/home.ts`, `home.html`

### 學習目標

- 使用 `signal()` 建立多個輸入狀態
- 使用 `toSignal()` 將 Observable 轉換為 Signal
- 使用 `computed()` 建立多層資料處理 pipeline
- 使用 `.set()` 和 `.update()` 更新 Signal
- 實作 spinner 顯示與隱藏

### 資料流架構

```
symbolText + symbolStatus + pageConfig (輸入 Signals)
                   ↓
         rawExchangeInfo (toSignal 轉換 API)
                   ↓
         filteredSymbols (computed 過濾)
                   ↓
         paginatedSymbols (computed 分頁)
                   ↓
         viewData (資料擴充)
```

### 任務清單

- [ ] **TODO 4-1:** 建立 `symbolStatus` Signal
- [ ] **TODO 4-2:** 建立 `pageConfig` Signal
- [ ] **TODO 4-3:** 使用 `toSignal()` 轉換 API Observable
- [ ] **TODO 4-4:** 使用 `computed()` 建立過濾邏輯
- [ ] **TODO 4-5:** 使用 `computed()` 建立分頁邏輯
- [ ] **TODO 4-6:** 實作 `onPageChange()` 使用 `.set()` 更新
- [ ] **TODO 4-7:** 實作 `onSymbolStatusChange()`
- [ ] **TODO 4-8:** 實作 `resetPaginator()` 使用 `.update()`
- [ ] **TODO 4-9:** 在 Template 使用 `@for` 顯示 `viewData()`
- [ ] **TODO 4-10:** 綁定 `mat-paginator` 的 Signal 屬性

### 關鍵概念

```typescript
// toSignal - Observable 轉 Signal
private rawData = toSignal(this.api.getData(), { initialValue: null });

// Computed chain
filteredData = computed(() => {
  const data = this.rawData();
  const filter = this.filterText();
  return data?.filter(item => item.includes(filter)) ?? [];
});

// .set() vs .update()
this.pageConfig.set({ pageIndex: 0, pageSize: 10 });  // 完全替換
this.pageConfig.update(c => ({ ...c, pageIndex: 0 })); // 部分更新
```

---

## ⚫ Level 5: Signal ↔ RxJS 互轉與 model()

**檔案：** `src/app/page/home/home.ts`, `home.html`

### 學習目標

- 使用 `toObservable()` 將 Signal 轉換為 Observable
- 結合 `toSignal` + `toObservable` 處理非同步資料流
- 使用 `model()` 實現雙向綁定
- 理解 `switchMap` 如何處理 Race Condition

### 任務清單

- [ ] **TODO 5-1:** 使用 `model()` 建立雙向綁定的搜尋文字
- [ ] **TODO 5-2:** 結合 `toObservable` + `toSignal` 建立 `viewData`
- [ ] **TODO 5-3:** 在 Template 使用 `[(ngModel)]` 綁定 `model()`

### 關鍵概念

```typescript
// model() - 雙向綁定 Signal (Angular 17.1+)
symbolText = model<string>('');

// Signal → Observable → Signal (處理非同步)
viewData = toSignal(
  toObservable(this.paginatedSymbols).pipe(
    tap(() => this.layoutService.showSpinner()),
    switchMap((slice) =>
      this.api.getPrices(slice).pipe(tap(() => this.layoutService.hideSpinner()))
    )
  ),
  { initialValue: [] }
);
```

```html
<!-- model() 與 ngModel 雙向綁定 -->
<input [(ngModel)]="symbolText" />
```

---

## 📚 附錄：RxJS 傳統寫法對照

查看 `src/app/page/crpyto-detail/crpyto-detail.ts` 了解傳統 RxJS 寫法：

- `takeUntilDestroyed()` 管理訂閱生命週期
- `FormGroup` + `valueChanges` Observable
- 手動 `.subscribe()` 處理資料

比較 Signal 與 RxJS 的差異，理解 Signal 如何簡化狀態管理。

---

## 🌿 分支說明

- **`main`** - 練習版本（TODO 待完成）
- **`solution`** - 完整解答版本

如需參考解答：

```bash
git checkout solution
```

---

## 🎉 完成後你將學會

✅ 使用 `signal()` 建立響應式狀態  
✅ 使用 `.asReadonly()` 封裝 Signal  
✅ 使用 `computed()` 建立派生狀態  
✅ 使用 `effect()` 執行副作用  
✅ 使用 `input()` 取代 `@Input()`  
✅ 使用 `model()` 實現雙向綁定  
✅ 使用 `toSignal()` / `toObservable()` 與 RxJS 互轉  
✅ 建立多層 Computed Chain 資料流架構

Happy Coding! 🚀
