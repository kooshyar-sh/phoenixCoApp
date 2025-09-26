import { DecimalPipe, NgFor } from '@angular/common';
import { Component, AfterViewInit } from '@angular/core';
import { Chart } from 'chart.js/auto';
import { NgbDropdownModule } from '@ng-bootstrap/ng-bootstrap';
import { PaginationComponent } from '../../../../../../modules/shared/components/Pagination/pagination.component';

@Component({
  selector: 'app-wallet',
  templateUrl: './wallet.component.html',
  styleUrls: ['./wallet.component.scss'],
  imports: [DecimalPipe, 
    NgFor, 
    NgbDropdownModule,
    PaginationComponent
  ],
})
export class WalletComponent implements AfterViewInit {
  tokens = [
    {
      name: 'Bitcoin',
      symbol: 'BTC',
      logo: '../../../assets/images/Bitcoin.svg.png',
      balance: 0.4,
      price: 110642.99,
      saved: 0.1,
      staked: 0.05,
    },
    {
      name: 'Ethereum',
      symbol: 'ETH',
      logo: '../../../assets/images/eth.png',
      balance: 1.2,
      price: 3922.44,
      saved: 0.3,
      staked: 0.5,
    },
    {
      name: 'Tether',
      symbol: 'USDT',
      logo: '../../../assets/images/usdt.png',
      balance: 500,
      price: 1,
      saved: 200,
      staked: 100,
    },
    {
      name: 'Cardano',
      symbol: 'ADA',
      logo: '../../../assets/images/ada.png',
      balance: 1200,
      price: 0.45,
      saved: 300,
      staked: 200,
    },
    {
      name: 'Phoenix',
      symbol: 'XPHX',
      logo: '../../../assets/images/XPHX.png',
      balance: 700,
      price: 0.02,
      saved: 100,
      staked: 50,
    },
  ];

  currentPage = 1;
  itemsPerPage = 3;

  chartColors = ['#f1c40f', '#3498db', '#2ecc71', '#9b59b6', '#e74c3c'];

  mainBalance = 5560; // موجودی اصلی
  mainSymbol = 'XPHX'; // توکن اصلی انتخاب‌شده
  totalBalance = 96.9; // معادل دلاری/تتر

  ngAfterViewInit(): void {
    this.initChart();
  }

  initChart() {
    const ctx = document.getElementById('walletChart') as HTMLCanvasElement;

    new Chart(ctx, {
      type: 'doughnut',
      data: {
        labels: this.tokens.map((t) => t.symbol),
        datasets: [
          {
            data: this.tokens.map((t) => t.balance),
            backgroundColor: this.chartColors,
            borderWidth: 0,
          },
        ],
      },
      options: {
        cutout: '75%',
        plugins: {
          legend: { display: false }, // ✅ حذف legend پیش‌فرض
        },
      },
    });
  }
}
