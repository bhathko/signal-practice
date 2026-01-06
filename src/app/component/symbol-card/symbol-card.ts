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
  STATUS = SYMBOL_STATUS;
  symbol = input<SymbolCardView>({ symbol: 'BTC', status: SYMBOL_STATUS.BREAK, price: 0 });

  // 如何用 computed 来做状态变化的样式绑定？
  isDisabled = computed(() => this.symbol().status !== SYMBOL_STATUS.TRADING);
}
