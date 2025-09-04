import { NgIf } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-floating-claim-button',
  templateUrl: './floating-claim-button.component.html',
  styleUrls: ['./floating-claim-button.component.scss'],
  standalone: true,
})
export class FloatingClaimButtonComponent {
  claimed = false;
  xpTexts: { id: number; left: number }[] = [];
  showClaimedText = false;

  claim() {
    this.claimed = true;
    this.showClaimedText = true;

    // چندتا XP بسازیم که پرواز کنن و فاصله بیشتری داشته باشن
    for (let i = 0; i < 5; i++) {
      this.xpTexts.push({ id: i, left: (Math.random() - 0.5) * 120 });
    }

    // بعد دو ثانیه XP ها و متن +10XP محو میشن
    setTimeout(() => {
      this.xpTexts = [];
      this.showClaimedText = false;
    }, 2000);
  }
}
