import { Component, computed, input, signal } from '@angular/core';
import { SYMBOL_STATUS } from '../../core/repository/api.model';

export type SymbolCardView = {
  symbol: string;
  status: string;
  price?: number;
};

@Component({
  selector: 'app-symbol-card',
  imports: [],
  templateUrl: './symbol-card.html',
  styleUrl: './symbol-card.scss',
})
export class SymbolCard {
  /**
   * ===========================================
   * 🎯 Level 3: Signal Input 與 Computed
   * ===========================================
   *
   * 學習目標：
   * 1. 使用 input() 取代傳統 @Input() 裝飾器
   * 2. 使用 computed() 建立派生狀態（根據其他 Signal 計算而來的值）
   *
   * 說明：
   * - input() 是 Angular 17+ 的新語法，讓輸入屬性也變成 Signal
   * - computed() 會自動追蹤依賴，當依賴的 Signal 變化時自動重新計算
   * - 這讓我們可以用宣告式的方式定義「A 變了，B 也要跟著變」
   */

  STATUS = SYMBOL_STATUS;

  // TODO 3-1: 使用 input() 建立輸入 Signal
  // input() 可以接收父元件傳入的資料，並將其轉為 Signal
  // 提示：symbol = input<SymbolCardView>({ symbol: 'BTC', status: SYMBOL_STATUS.BREAK, price: 0 });
  symbol: any;

  // TODO 3-2: 使用 computed() 建立派生狀態
  // 當 symbol 的 status 不是 TRADING 時，卡片應該顯示為禁用狀態
  // computed() 內部會自動追蹤 this.symbol() 的變化
  // 提示：isDisabled = computed(() => this.symbol().status !== SYMBOL_STATUS.TRADING);
  isDisabled: any;
}
