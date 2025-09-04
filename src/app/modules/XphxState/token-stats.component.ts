import { Component, OnInit, OnDestroy, ElementRef, ViewChild, AfterViewInit } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { Chart } from 'chart.js/auto';

@Component({
  selector: 'app-token-stats',
  templateUrl: './token-stats.component.html',
  styleUrls: ['./token-stats.component.scss'],
  standalone: true,
  imports: [DecimalPipe]
})
export class TokenStatsComponent implements OnInit, AfterViewInit, OnDestroy {
  @ViewChild('chartCanvas') chartCanvas!: ElementRef<HTMLCanvasElement>;
  
  tokenData: any;
  selectedRange = '30d';
  chart: Chart | null = null;
  currentPrice = 0.002182;

  ngOnInit() {
    this.tokenData = {
      quote: {
        USD: {
          market_cap: 34260,
          volume_24h: 444.62,
        },
      },
      circulating_supply: 15490000,
      total_supply: 3300000,
    };
  }

  ngAfterViewInit() {
    this.loadChart();
  }

  loadChart() {
    if (this.chart) {
      this.chart.destroy();
    }

    let fakeData;
    if (this.selectedRange === '30d') {
      fakeData = {
        labels: Array.from({ length: 30 }, (_, i) => `Day ${i + 1}`),
        prices: Array.from({ length: 30 }, () => this.currentPrice * (0.95 + Math.random() * 0.1))
      };
    } else if (this.selectedRange === '1y') {
      fakeData = {
        labels: Array.from({ length: 12 }, (_, i) => `Month ${i + 1}`),
        prices: Array.from({ length: 12 }, () => this.currentPrice * (0.8 + Math.random() * 0.4))
      };
    } else {
      fakeData = {
        labels: Array.from({ length: 60 }, (_, i) => `M${i + 1}`),
        prices: Array.from({ length: 60 }, () => this.currentPrice * (0.5 + Math.random() * 1))
      };
    }

    this.chart = new Chart(this.chartCanvas.nativeElement, {
      type: 'line',
      data: {
        labels: fakeData.labels,
        datasets: [
          {
            label: 'XPHX Price',
            data: fakeData.prices,
            borderColor: '#FFD700',
            backgroundColor: 'rgba(255,215,0,0.1)',
            fill: true,
            tension: 0.3,
            pointBackgroundColor: '#FFD700',
            pointBorderColor: '#000',
            pointRadius: 2,
            pointHoverRadius: 4
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { 
          legend: { 
            display: false 
          },
          tooltip: {
            mode: 'index',
            intersect: false,
            backgroundColor: '#2a2a2a',
            titleColor: '#ffd700',
            bodyColor: '#fff',
            borderColor: '#ffd700',
            borderWidth: 1
          }
        },
        scales: {
          x: { 
            grid: { 
              color: 'rgba(255,255,255,0.1)' 
            },
            ticks: {
              color: '#888'
            }
          },
          y: { 
            grid: { 
              color: 'rgba(255,255,255,0.1)' 
            },
            ticks: {
              color: '#888'
            }
          }
        },
        interaction: {
          mode: 'nearest',
          axis: 'x',
          intersect: false
        }
      }
    });
  }

  changeRange(range: string) {
    this.selectedRange = range;
    this.loadChart();
  }

  ngOnDestroy() {
    if (this.chart) {
      this.chart.destroy();
    }
  }
}