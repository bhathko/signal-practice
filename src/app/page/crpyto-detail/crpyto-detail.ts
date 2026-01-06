import { Component, DestroyRef, ElementRef, inject, Injector, ViewChild } from '@angular/core';
import { BINANCE_TIME_INTERVAL, BINANCE_TIME_OPTIONS } from '../../core/repository/api.model';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { fromEvent } from 'rxjs';
import { LayoutService } from '../../core/services/layout/layout.service';
import { ApiRepository } from '../../core/repository/api.repository';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { CandlestickSeries, createChart, IChartApi } from 'lightweight-charts';
import moment from 'moment';
import { MatSelectModule } from '@angular/material/select';
import { Location } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-crpyto-detail',
  imports: [ReactiveFormsModule, MatSelectModule, MatButtonModule, MatCardModule],
  templateUrl: './crpyto-detail.html',
  styleUrl: './crpyto-detail.scss',
})
export class CrpytoDetail {
  @ViewChild('chartBody', { static: true }) chartBody: ElementRef | undefined;

  destroyRef = inject(DestroyRef);
  fb = inject(FormBuilder);
  apiRepository = inject(ApiRepository);
  route = inject(ActivatedRoute);
  layoutService = inject(LayoutService);
  location = inject(Location);

  tradeChart: IChartApi | undefined;
  candleSeries: any;

  targetSymbol: string = '';
  intervalOptions = BINANCE_TIME_OPTIONS;

  form: FormGroup = this.fb.group({
    interval: [BINANCE_TIME_INTERVAL.ONE_DAY],
  });

  defaultChartSize = {
    width: window.innerWidth > 1200 ? 1200 : window.innerWidth,
    height: window.innerHeight > 600 ? 600 : window.innerHeight,
  };

  get intervalControl(): FormControl {
    return this.form.get('interval') as FormControl;
  }

  constructor() {
    this.targetSymbol = this.route.snapshot.params['symbol'];
    this.layoutService.showSpinner();
  }

  ngOnInit(): void {
    this.onChartInit();
    this.onOptionsChange();
    this.onWindowResize();
  }

  onWindowResize() {
    fromEvent(window, 'resize')
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => {
        this.tradeChart?.resize(
          window.innerWidth > 1200 ? 1200 : window.innerWidth,
          window.innerHeight > 600 ? 600 : window.innerHeight,
          true
        );
      });
  }

  onChartInit() {
    this.apiRepository.getKlines(this.targetSymbol, BINANCE_TIME_INTERVAL.ONE_DAY).subscribe({
      next: (data) => {
        const chartOptions = {
          layout: { textColor: 'black', background: { type: 'solid', color: 'white' } },
        };
        this.tradeChart = createChart(this.chartBody?.nativeElement, this.defaultChartSize);
        this.candleSeries = this.tradeChart.addSeries(CandlestickSeries, {
          upColor: '#26a69a',
          downColor: '#ef5350',
          borderVisible: false,
          wickUpColor: '#26a69a',
          wickDownColor: '#ef5350',
        });
        const seriesData = this.transferData(data);
        this.candleSeries.setData(seriesData);
        this.layoutService.hideSpinner();
      },
      error: () => {
        this.layoutService.hideSpinner();
      },
    });
  }

  onOptionsChange() {
    this.intervalControl.valueChanges
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((value) => {
        this.layoutService.showSpinner();
        this.apiRepository.getKlines(this.targetSymbol, value).subscribe({
          next: (data) => {
            const seriesData = this.transferData(data);
            this.tradeChart?.removeSeries(this.candleSeries);
            this.candleSeries = this.tradeChart?.addSeries(CandlestickSeries, {
              upColor: '#26a69a',
              downColor: '#ef5350',
              borderVisible: false,
              wickUpColor: '#26a69a',
              wickDownColor: '#ef5350',
            });
            this.candleSeries.setData(seriesData);
            this.layoutService.hideSpinner();
          },
          error: () => {
            this.layoutService.hideSpinner();
          },
        });
      });
  }

  transferData(data: any) {
    return data.map((item: any) => {
      return {
        time: moment(item[0]).format('YYYY-MM-DD'),
        open: parseFloat(item[1]),
        high: parseFloat(item[2]),
        low: parseFloat(item[3]),
        close: parseFloat(item[4]),
      };
    });
  }

  public goBack(): void {
    this.location.back();
  }
}
