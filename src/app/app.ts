import { Component, effect, inject, signal } from '@angular/core';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { RouterOutlet } from '@angular/router';
import { LayoutService } from './core/services/layout/layout.service';
import { SymbolCard } from "./component/symbol-card/symbol-card";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, MatProgressSpinnerModule, SymbolCard],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  /**
   * ===========================================
   * 🎯 Level 2: Component 中使用 Signal
   * ===========================================
   *
   * 學習目標：
   * 1. 在 Component 中建立 signal() 儲存本地狀態
   * 2. 使用 inject() 注入 Service 並取得其 Signal
   * 3. 使用 effect() 監聽 Signal 變化並執行副作用
   * 4. 在 Template 中使用 signal() 語法讀取值
   */

  // TODO 2-1: 建立一個 Signal 儲存頁面標題
  // 提示：protected readonly title = signal('Crypto Dashboard');
  protected readonly title: any;

  // TODO 2-2: 注入 LayoutService
  // 提示：layoutService = inject(LayoutService);
  layoutService: any;

  // TODO 2-3: 取得 LayoutService 的 spinner Signal
  // 提示：spinner = this.layoutService.spinner;
  spinner: any;

  constructor() {
    // TODO 2-4: 使用 effect() 監聽 spinner 變化並輸出 log
    // effect() 會在其內部讀取的 Signal 變化時自動執行
    // 提示：
    // effect(() => {
    //   console.log('Spinner 狀態變化:', this.spinner());
    // });
  }
}
