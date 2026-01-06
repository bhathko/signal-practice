import { Component, computed, inject, model, signal } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatCardModule } from '@angular/material/card';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { FormsModule } from '@angular/forms';
import { map, switchMap, tap } from 'rxjs/operators';
import { of } from 'rxjs';
import { ApiRepository } from '../../core/repository/api.repository';
import { SYMBOL_STATUS, SYMBOL_STATUS_OPTIONS } from '../../core/repository/api.model';
import { SymbolCard, SymbolCardView } from '../../component/symbol-card/symbol-card';
import { Router } from '@angular/router';
import { LayoutService } from '../../core/services/layout/layout.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [MatSelectModule, MatInputModule, MatCardModule, MatPaginatorModule, SymbolCard, FormsModule],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  /**
   * ===========================================
   * 🎯 Level 4: toSignal 與 Computed Chain
   * ===========================================
   *
   * 學習目標：
   * 1. 使用 signal() 建立多個輸入狀態（過濾條件）
   * 2. 使用 toSignal() 將 Observable 轉換為 Signal
   * 3. 使用 computed() 建立多層資料處理 pipeline
   * 4. 使用 .set() 和 .update() 更新 Signal
   * 5. 實作 spinner 顯示與隱藏
   *
   * 資料流架構：
   * symbolText + symbolStatus + pageConfig (輸入 Signals)
   *                    ↓
   *          rawExchangeInfo (toSignal 轉換 API 資料)
   *                    ↓
   *          filteredSymbols (computed 過濾)
   *                    ↓
   *          paginatedSymbols (computed 分頁)
   *                    ↓
   *          viewData (toSignal + toObservable 擴充價格資料)
   */

  /**
   * ===========================================
   * 🎯 Level 5: Signal ↔ RxJS 互轉與 model()
   * ===========================================
   *
   * 學習目標：
   * 1. 使用 toObservable() 將 Signal 轉換為 Observable
   * 2. 結合 toSignal + toObservable 處理非同步資料流
   * 3. 使用 model() 實現雙向綁定
   * 4. 理解 switchMap 如何處理 Race Condition
   */

  SYMBOL_STATUS_OPTION = SYMBOL_STATUS_OPTIONS;
  apiRepository = inject(ApiRepository);
  router = inject(Router);
  layoutService = inject(LayoutService);

  // ===========================================
  // Level 4: 輸入訊號 (Input Signals)
  // ===========================================

  // TODO 4-1: 建立 symbolStatus Signal 儲存下拉選單的選擇
  // 提示：symbolStatus = signal<SYMBOL_STATUS | null>(null);
  symbolStatus: any;

  // TODO 4-2: 建立 pageConfig Signal 儲存分頁設定
  // 提示：pageConfig = signal<{ pageIndex: number; pageSize: number }>({ pageIndex: 0, pageSize: 10 });
  pageConfig: any;

  // ===========================================
  // Level 5: model() 雙向綁定
  // ===========================================

  // TODO 5-1: 使用 model() 建立雙向綁定的搜尋文字
  // model() 可以同時作為輸入和輸出，自動與 Template 的 [(ngModel)] 同步
  // 提示：symbolText = model<string>('');
  symbolText: any;

  // ===========================================
  // Level 4: toSignal - Observable 轉 Signal
  // ===========================================

  // TODO 4-3: 使用 toSignal() 將 API Observable 轉換為 Signal
  // toSignal() 會訂閱 Observable 並將最新值轉為 Signal
  // initialValue 是必要的，避免在資料載入前 Template 報錯
  // 提示：
  // private rawExchangeInfo = toSignal(this.apiRepository.getExchangeInfo(), { initialValue: null });
  private rawExchangeInfo: any;

  // ===========================================
  // Level 4: Computed Chain - 過濾層
  // ===========================================

  // TODO 4-4: 使用 computed() 建立過濾邏輯
  // 當 symbolText、symbolStatus 或 rawExchangeInfo 任一改變時，自動重新計算
  // 提示：
  // filteredSymbols = computed(() => {
  //   const rawData = this.rawExchangeInfo();
  //   if (!rawData) return [];
  //
  //   const text = this.symbolText().toLowerCase();
  //   const status = this.symbolStatus();
  //
  //   return rawData.symbols.filter((item) => {
  //     const matchesText = text === '' || item.symbol.toLowerCase().includes(text);
  //     const matchesStatus = status === null || item.status === status;
  //     return matchesText && matchesStatus;
  //   });
  // });
  filteredSymbols: any;

  // ===========================================
  // Level 4: Computed Chain - 分頁層
  // ===========================================

  // TODO 4-5: 使用 computed() 建立分頁邏輯
  // 根據 filteredSymbols 和 pageConfig 計算當前頁面的資料
  // 提示：
  // paginatedSymbols = computed(() => {
  //   const list = this.filteredSymbols();
  //   const { pageIndex, pageSize } = this.pageConfig();
  //   const start = pageIndex * pageSize;
  //   return list.slice(start, start + pageSize);
  // });
  paginatedSymbols: any;

  // ===========================================
  // Level 5: toObservable + toSignal - 資料擴充層
  // ===========================================

  // TODO 5-2: 結合 toObservable 和 toSignal 處理非同步資料流
  // 目標：監聽分頁資料變化，為每筆資料補上即時價格
  //
  // 步驟：
  // 1. toObservable(this.paginatedSymbols) - 將 Signal 轉為 Observable
  // 2. switchMap - 當 Signal 快速變化時，自動取消前一次未完成的請求
  // 3. 呼叫 API 取得價格，並整合資料
  // 4. toSignal - 將最終結果轉回 Signal 供 Template 使用
  //
  // 提示：
  // viewData = toSignal(
  //   toObservable(this.paginatedSymbols).pipe(
  //     tap(() => this.layoutService.showSpinner()),  // 顯示 spinner
  //     switchMap((currentSlice) => {
  //       if (currentSlice.length === 0) {
  //         this.layoutService.hideSpinner();
  //         return of([]);
  //       }
  //       const symbolNames = currentSlice.map((s) => s.symbol);
  //       return this.apiRepository.getSymbolPriceTicker(symbolNames).pipe(
  //         map((tickers) => {
  //           const tickerMap = new Map(tickers.map((t) => [t.symbol, t.price]));
  //           return currentSlice.map((s) => ({
  //             symbol: s.symbol,
  //             status: s.status,
  //             price: tickerMap.get(s.symbol) || 0,
  //           }));
  //         }),
  //         tap(() => this.layoutService.hideSpinner())  // 隱藏 spinner
  //       );
  //     })
  //   ),
  //   { initialValue: [] }
  // );
  viewData: any;

  // ===========================================
  // 事件處理 (Event Handlers)
  // ===========================================

  onPageChange(event: PageEvent) {
    // TODO 4-6: 使用 .set() 更新 pageConfig
    // 提示：this.pageConfig.set({ pageIndex: event.pageIndex, pageSize: event.pageSize });
  }

  onSymbolStatusChange(status: SYMBOL_STATUS) {
    // TODO 4-7: 使用 .set() 更新 symbolStatus，並重置分頁
    // 提示：
    // this.symbolStatus.set(status);
    // this.resetPaginator();
  }

  onSymbolClick(item: SymbolCardView) {
    if (item.status === SYMBOL_STATUS.TRADING) {
      this.router.navigate(['/', 'crypto', item.symbol]);
    }
  }

  resetPaginator() {
    // TODO 4-8: 使用 .update() 重置分頁到第一頁
    // .update() 接收一個函數，參數是當前值，回傳新值
    // 提示：this.pageConfig.update((c) => ({ ...c, pageIndex: 0 }));
  }
}
