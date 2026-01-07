import { Component, effect, inject, signal } from '@angular/core';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { RouterOutlet } from '@angular/router';
import { LayoutService } from './core/services/layout/layout.service';
import { SymbolCard } from './component/symbol-card/symbol-card';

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

  // TODO 2-1: 建立 title Signal，值為 'Crypto Dashboard'
  protected readonly title: any;

  // TODO 2-2: 使用 inject() 注入 LayoutService
  layoutService: any;

  // TODO 2-3: 從 layoutService 取得 spinner Signal
  spinner: any;

  constructor() {
    // TODO 2-4: 使用 effect() 監聽 spinner 變化，當變化時 console.log 輸出狀態
  }
}
