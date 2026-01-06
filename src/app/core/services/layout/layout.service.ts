import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class LayoutService {
  private _spinner = signal(false);

  spinner = this._spinner.asReadonly();

  showSpinner() {
    this._spinner.set(true);
  }

  hideSpinner() {
    this._spinner.set(false);
  }
}
