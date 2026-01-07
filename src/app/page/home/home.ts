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
  imports: [
    MatSelectModule,
    MatInputModule,
    MatCardModule,
    MatPaginatorModule,
    SymbolCard,
    FormsModule,
  ],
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

  // TODO 4-1: 建立 symbolStatus Signal（型別 SYMBOL_STATUS | null，初始值 null）
  symbolStatus: any;

  // TODO 4-2: 建立 pageConfig Signal（包含 pageIndex 和 pageSize，初始值 0 和 10）
  pageConfig: any;

  // ===========================================
  // Level 5: model() 雙向綁定
  // ===========================================

  // TODO 5-1: 使用 model() 建立 symbolText，初始值空字串
  symbolText: any;

  // ===========================================
  // Level 4: toSignal - Observable 轉 Signal
  // ===========================================

  // TODO 4-3: 使用 toSignal() 將 apiRepository.getExchangeInfo() 轉為 Signal
  // 需設定 initialValue 為 null
  private rawExchangeInfo: any;

  // ===========================================
  // Level 4: Computed Chain - 過濾層
  // ===========================================

  // TODO 4-4: 使用 computed() 建立 filteredSymbols
  // 根據 symbolText 和 symbolStatus 過濾 rawExchangeInfo 中的 symbols
  filteredSymbols: any;

  // ===========================================
  // Level 4: Computed Chain - 分頁層
  // ===========================================

  // TODO 4-5: 使用 computed() 建立 paginatedSymbols
  // 根據 pageConfig 對 filteredSymbols 進行分頁切片
  paginatedSymbols: any;

  // ===========================================
  // Level 5: toObservable + toSignal - 資料擴充層
  // ===========================================

  // TODO 5-2: 建立 viewData
  // 將 paginatedSymbols 轉為 Observable，用 switchMap 呼叫 getSymbolPriceTicker 取得價格
  // 整合 symbol、status、price 後轉回 Signal
  // 在請求開始時 showSpinner()，結束時 hideSpinner()
  viewData: any;

  // ===========================================
  // 事件處理 (Event Handlers)
  // ===========================================

  onPageChange(event: PageEvent) {
    // TODO 4-6: 更新 pageConfig（使用 .set()）
  }

  onSymbolStatusChange(status: SYMBOL_STATUS) {
    // TODO 4-7: 更新 symbolStatus 並呼叫 resetPaginator()
  }

  onSymbolClick(item: SymbolCardView) {
    if (item.status === SYMBOL_STATUS.TRADING) {
      this.router.navigate(['/', 'crypto', item.symbol]);
    }
  }

  resetPaginator() {
    // TODO 4-8: 使用 .update() 將 pageIndex 重置為 0
  }
}
