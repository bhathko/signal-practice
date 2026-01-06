import { Component, computed, inject, signal } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatCardModule } from '@angular/material/card';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { map, switchMap } from 'rxjs/operators';
import { of } from 'rxjs';
import { ApiRepository } from '../../core/repository/api.repository';
import { SYMBOL_STATUS, SYMBOL_STATUS_OPTIONS } from '../../core/repository/api.model';
import { SymbolCard, SymbolCardView } from '../../component/symbol-card/symbol-card';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [MatSelectModule, MatInputModule, MatCardModule, MatPaginatorModule, SymbolCard],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  SYMBOL_STATUS_OPTION = SYMBOL_STATUS_OPTIONS;
  apiRepository = inject(ApiRepository);
  router = inject(Router);

  // --- 1. 輸入訊號 (Inputs) ---
  // 這些是驅動整個頁面變化的源頭 (Source of Truth)
  symbolText = signal<string>('');
  symbolStatus = signal<SYMBOL_STATUS | null>(null);
  pageConfig = signal<{ pageIndex: number; pageSize: number }>({ pageIndex: 0, pageSize: 10 });

  // --- 2. 原始資料層 (Stage 1: Raw Data) ---
  // 提示：這是最底層的靜態資料。
  // 我們只在元件初始化時呼叫一次 API，避免每次過濾或換頁都重新抓取這包龐大的資料。
  private rawExchangeInfo = toSignal(this.apiRepository.getExchangeInfo(), { initialValue: null });

  // --- 3. 過濾邏輯層 (Stage 2: Filtering) ---
  // 提示：利用 computed 進行「記憶體內 (In-memory)」的高效過濾。
  // 當 symbolText, symbolStatus 或 rawExchangeInfo 任一改變時，此處會自動重新計算。
  filteredSymbols = computed(() => {
    const rawData = this.rawExchangeInfo();

    // 若資料尚未載入，回傳空陣列以避免錯誤
    if (!rawData) return [];

    const text = this.symbolText().toLowerCase();
    const status = this.symbolStatus();

    return rawData.symbols.filter((item) => {
      const matchesText = text === '' || item.symbol.toLowerCase().includes(text);
      const matchesStatus = status === null || item.status === status;
      return matchesText && matchesStatus;
    });
  });

  // --- 4. 分頁切片層 (Stage 3: Pagination) ---
  // 提示：此處負責計算「當前頁面」應該顯示哪些 Symbol。
  // 這樣設計的好處是：當使用者換頁時，我們只針對這 10 筆資料去後端抓價格，而不是全部。
  paginatedSymbols = computed(() => {
    const list = this.filteredSymbols();
    const { pageIndex, pageSize } = this.pageConfig();

    const start = pageIndex * pageSize;
    const end = start + pageSize;

    // 透過 slice 取出當前頁面的資料子集
    return list.slice(start, end);
  });

  // --- 5. 資料擴充/視圖層 (Stage 4: Data Enrichment / View Model) ---
  // 提示：這是結合 Signal 與 RxJS 的關鍵區域。
  // 目標：監聽分頁後的資料 (paginatedSymbols)，並為這幾筆資料「補上」即時價格。
  viewData = toSignal(
    toObservable(this.paginatedSymbols).pipe(
      // 步驟 A: 使用 switchMap 處理 Race Condition
      // 如果使用者快速連續換頁，switchMap 會自動取消上一次尚未完成的價格請求。
      switchMap((currentSlice) => {
        if (currentSlice.length === 0) return of([]);

        // 取出當前頁面的 Symbol 名稱陣列 (例如: ['BTCUSDT', 'ETHUSDT'...])
        const symbolNames = currentSlice.map((s) => s.symbol);

        return this.apiRepository.getSymbolPriceTicker(symbolNames).pipe(
          map((tickers) => {
            // 步驟 B: 資料整合 (Data Merging)
            // 將 Ticker 陣列轉換為 Map，以利於 O(1) 快速查找
            const tickerMap = new Map(tickers.map((t) => [t.symbol, t.price]));

            // 回傳整合了「靜態資訊」與「動態價格」的最終物件
            return currentSlice.map((s) => ({
              symbol: s.symbol,
              status: s.status,
              price: tickerMap.get(s.symbol) || 0, // 防呆處理：若找不到價格則顯示 0
            }));
          })
        );
      })
    ),
    { initialValue: [] } // 初始值設為空陣列，避免 Template 報錯
  );

  // --- 事件處理 (Event Handlers) ---

  onPageChange(event: PageEvent) {
    // 提示：只需要更新 Signal，後續的 computed 和 api call 會自動觸發。
    this.pageConfig.set({ pageIndex: event.pageIndex, pageSize: event.pageSize });

    // 可選：如果你希望換頁時自動滾動到頂部
    // window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  onSymbolTextChange(value: string) {
    this.symbolText.set(value);
    this.resetPaginator();
  }

  onSymbolStatusChange(status: SYMBOL_STATUS) {
    this.symbolStatus.set(status);
    this.resetPaginator();
  }

  onSymbolClick(item: SymbolCardView) {
    if (item.status === SYMBOL_STATUS.TRADING) {
      this.router.navigate(['/', 'crypto', item.symbol]);
    }
  }

  // 提示：當過濾條件改變時 (例如搜尋)，通常需要將頁碼重置為 0
  resetPaginator() {
    this.pageConfig.update((c) => ({ ...c, pageIndex: 0 }));
  }
}
