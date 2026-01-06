import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { ExchangeInfoResp, SymbolPriceTickerResp } from './api.model';

@Injectable({
  providedIn: 'root',
})
export class ApiRepository {
  REST_API_URL = 'http://localhost:9090/https://api1.binance.com/api/v3';

  http = inject(HttpClient);

  getExchangeInfo() {
    return this.http.get<ExchangeInfoResp>(`${this.REST_API_URL}/exchangeInfo`);
  }

  getSymbolPriceTicker(symbols?: Array<string>) {
    return this.http.get<SymbolPriceTickerResp>(
      `${this.REST_API_URL}/ticker/price?symbols=["${symbols?.join('","')}"]`
    );
  }

  getKlines(symbol: string, interval: string) {
    return this.http.get<Array<Array<any>>>(
      `${this.REST_API_URL}/klines?symbol=${symbol}&interval=${interval}`
    );
  }
}
