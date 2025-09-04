import { Component, OnInit } from '@angular/core';
import { CryptoService } from './service/crypto.service';
import { DecimalPipe, NgClass, NgFor } from '@angular/common';
import { MarqueeComponent } from '../shared/components/maquee/marquee.component';

@Component({
  selector: 'app-crypto-ticker',
  templateUrl: './crypto-ticker.component.html',
  styleUrls: ['./crypto-ticker.component.scss'],
  imports: [NgClass, DecimalPipe, MarqueeComponent]
})
export class CryptoTickerComponent implements OnInit {
  coins: any[] = [];

  constructor(private cryptoService: CryptoService) {}

  ngOnInit(): void {
    this.loadCoins();
    setInterval(() => {
      this.loadCoins();
    }, 60000); 
  }

  loadCoins() {
    this.cryptoService.getTopCoins().subscribe(data => {
      this.coins = data;
    });
  }

}
