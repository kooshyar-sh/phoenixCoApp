import { Component, OnInit, AfterViewInit, OnDestroy, QueryList, ViewChildren, ElementRef } from '@angular/core';
import { Chart } from 'chart.js/auto';
import { NgbNavModule } from '@ng-bootstrap/ng-bootstrap';
import { DecimalPipe, NgClass } from '@angular/common';

@Component({
  selector: 'app-token-stats',
  templateUrl: './token-stats.component.html',
  styleUrls: ['./token-stats.component.scss'],
  standalone: true,
  imports: [NgbNavModule, DecimalPipe, NgClass],
})
export class TokenStatsComponent implements OnInit, AfterViewInit, OnDestroy {
  @ViewChildren('chartCanvas') chartCanvasList!: QueryList<ElementRef<HTMLCanvasElement>>;

  activeToken = 'XPHX';
  tokenList = ['XPHX', 'NEOSUN', 'PHSUN'];

  charts: { [key: string]: Chart | null } = {};
  selectedRange: { [key: string]: string } = {};

  tokenMetrics: Record<string, any> = {
    XPHX: { market_cap: 34260, volume_24h: 444.62, circulating_supply: 15490000, total_supply: 3300000, price: 0.002182, change: 0.0, max_supply: 3300000, holders: 724 },
    NEOSUN: { market_cap: 120000, volume_24h: 2200, circulating_supply: 5000000, total_supply: 8000000, price: 0.0051, change: 1.23, max_supply: 8000000, holders: 1020 },
    PHSUN: { market_cap: 78000, volume_24h: 1300, circulating_supply: 2100000, total_supply: 5000000, price: 0.0123, change: -0.45, max_supply: 5000000, holders: 540 },
  };

  ngOnInit() {
    this.tokenList.forEach(t => this.selectedRange[t] = '30d');
  }

  ngAfterViewInit() {
    this.renderChart(this.activeToken);
  }

  ngOnDestroy() {
    Object.values(this.charts).forEach(c => c?.destroy());
  }

  onTokenChange(event: any) {
    this.activeToken = event.nextId;
    this.renderChart(this.activeToken);
  }

  changeRange(token: string, range: string) {
    this.selectedRange[token] = range;
    this.renderChart(token);
  }

  private generateFakeData(range: string) {
    if (range === '30d') {
      return {
        labels: Array.from({ length: 30 }, (_, i) => `${i + 1}`),
        prices: Array.from({ length: 30 }, () => 0.002 + Math.random() * 0.001),
      };
    } else if (range === '1y') {
      return {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'],
        prices: Array.from({ length: 8 }, () => 1 + Math.random() * 0.5),
      };
    } else {
      return {
        labels: ['2020', '2021', '2022', '2023', '2024'],
        prices: Array.from({ length: 5 }, () => 5 + Math.random() * 2),
      };
    }
  }

  renderChart(token: string) {
    this.charts[token]?.destroy();

    const canvas = this.chartCanvasList.find(c => c.nativeElement.dataset['token'] === token)?.nativeElement;
    if (!canvas) return;

    const fakeData = this.generateFakeData(this.selectedRange[token]);

    this.charts[token] = new Chart(canvas, {
      type: 'line',
      data: {
        labels: fakeData.labels,
        datasets: [{
          label: `${token} Price`,
          data: fakeData.prices,
          borderColor: '#FFD700',
          backgroundColor: 'rgba(255,215,0,0.1)',
          fill: true,
          tension: 0.3,
          pointBackgroundColor: '#FFD700',
          pointBorderColor: '#000',
          pointRadius: 2,
          pointHoverRadius: 4,
        }],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          x: { ticks: { color: '#888' }, grid: { color: 'rgba(255,255,255,0.1)' } },
          y: {
            ticks: {
              color: '#888',
              callback: (value) => '$' + Number(value).toFixed(4),
            },
            grid: { color: 'rgba(255,255,255,0.1)' },
          },
        },
      },
    });
  }
}
