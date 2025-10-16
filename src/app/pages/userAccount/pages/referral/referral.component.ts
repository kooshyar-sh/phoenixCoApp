import { NgFor, NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CustomQrCodeComponent } from '../../../../modules/shared/components/custom-qr-code/custom-qr-code.component';

@Component({
  selector: 'app-referral',
  templateUrl: './referral.component.html',
  styleUrls: ['./referral.component.scss'],
  imports: [FormsModule , CustomQrCodeComponent, NgFor],
})
export class ReferralComponent {
   referralCode = '30447102';
  referralLink = 'https://xphxco.org/ref/30447102';
  totalReferrals = 5;

  referrals = [
    { level1: 'abahbh1380@gmail.com', level2: '-', reward: '0.00' },
    { level1: 'abahbh1380@gmail.com', level2: 'hamed.pahlan8194@gmail.com', reward: '0.09' },
    { level1: 'izadihamid70@gmail.com', level2: '-', reward: '0.00' },
    { level1: 'king.of.the.coins2020@gmail.com', level2: '-', reward: '0.00' },
    { level1: 'navidmax85@gmail.com', level2: '-', reward: '0.00' }
  ];

  copyCode() {
    navigator.clipboard.writeText(this.referralCode);
    alert('Referral code copied!');
  }
}
