import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class LayoutService {
  /**
   * ===========================================
   * 🎯 Level 1: Signal 基礎 - 建立與封裝
   * ===========================================
   *
   * 學習目標：
   * 1. 使用 signal() 建立響應式狀態
   * 2. 使用 .asReadonly() 封裝 Signal，防止外部直接修改
   * 3. 使用 .set() 方法更新 Signal 值
   *
   * 說明：
   * - LayoutService 負責管理全域 UI 狀態（如 loading spinner）
   * - 我們希望 spinner 狀態只能透過 showSpinner/hideSpinner 方法修改
   * - 外部只能「讀取」spinner 狀態，不能直接「寫入」
   */

  // TODO 1-1: 建立私有 Signal 儲存 spinner 狀態（初始值 false）
  private _spinner: any;

  // TODO 1-2: 將 _spinner 轉為 readonly 供外部讀取
  spinner: any;

  showSpinner() {
    // TODO 1-3: 將 spinner 設為 true
  }

  hideSpinner() {
    // TODO 1-4: 將 spinner 設為 false
  }
}
