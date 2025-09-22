import { Component } from '@angular/core';

@Component({
  selector: 'app-coin-flip',
  templateUrl: './coin-flip.component.html',
  styleUrls: ['./coin-flip.component.scss'],
})
export class CoinFlipComponent {
  balance: number = 100;
  betAmount: number = 10;
  choice: 'heads' | 'tails' | null = null;
  result: 'heads' | 'tails' | null = null;
  flipping: boolean = false;
  message: string = '';
  rotation: number = 0; // برای کنترل زاویه transform سکه

  pick(side: 'heads' | 'tails') {
    if (this.flipping) return;
    this.choice = side;
  }

  flipCoin() {
  if (!this.choice || this.balance < this.betAmount) {
    this.message = '⚠️ Please choose a side and ensure enough balance.';
    return;
  }

  this.balance -= this.betAmount;

  const result: 'heads' | 'tails' = Math.random() > 0.5 ? 'heads' : 'tails';
  this.result = null; // قبل از شروع انیمیشن

  this.flipping = true;
  this.message = '';
  
  // بعد از پایان انیمیشن، نتیجه را نشان بده
  setTimeout(() => {
    this.result = result;

    if (this.result === this.choice) {
      this.balance += this.betAmount * 2;
      this.message = `🎉 You Won! Result was ${this.result.toUpperCase()}`;
    } else {
      this.message = `❌ You Lost! Result was ${this.result.toUpperCase()}`;
    }
    this.flipping = false;
  }, 3000); // طول انیمیشن
}

}
