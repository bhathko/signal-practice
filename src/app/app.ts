import { Component, inject, signal } from '@angular/core';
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
  protected readonly title = signal('Crypto Dashboard');
  layoutService = inject(LayoutService);
  spinner = this.layoutService.spinner;
}
