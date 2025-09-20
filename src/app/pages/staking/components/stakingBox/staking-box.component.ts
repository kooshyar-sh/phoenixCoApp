import { DecimalPipe, NgClass } from '@angular/common';
import { Component, Input } from '@angular/core';
import { CustomCheckboxComponent } from '../../../../modules/shared/components/custom-checkbox/custom-checkbox.component';
import {
  CountdownComponent,
  CountdownConfig,
  CountdownEvent,
} from 'ngx-countdown';

@Component({
  selector: 'app-staking-box',
  templateUrl: './staking-box.component.html',
  styleUrls: ['./staking-box.component.scss'],
  standalone: true,
  imports: [DecimalPipe, NgClass, CustomCheckboxComponent, CountdownComponent],
})
export class StakingBoxComponent {
  autoCompound: boolean = false;

  constructor() {}

  @Input() apr: number = 12; // نمونه برای مقدار APR
  @Input() allocation: number = 100000; // نمونه برای مقدار Allocation
  @Input() duration: number = 200; // نمونه برای مدت زمان
  @Input() reward: number = 120000; // نمونه برای مقدار Reward
  @Input() frozen: number = 17800; // نمونه برای مقدار Frozen
  @Input() upcoming: number = 3809; // نمونه برای مقدار Upcoming
  @Input() claimable: number = 900; // نمونه برای مقدار Claimable
  @Input() totalTokens: number = 50000; // نمونه برای تعداد کل توکن‌ها
  @Input() progress: number = 50; // نمونه برای وضعیت progress bar
  @Input() stakingType: string = 'XPHX Flexible Staking'; // جدید

  // Countdown config
  countConfig: CountdownConfig = {
    leftTime: 259200, // 3 days = fake data
    format: 'd:HH:mm:ss',
    prettyText: (text) => {
      const parts = text.split(':'); // [d, HH, mm, ss]
      const labels = ['d', 'h', 'm', 's']; // correct order

      return `
      <div class="d-flex justify-content-center gap-3">
        ${parts
          .map(
            (v, i) => `
            <div class="countdown-box">
              <div class="countdown-value">${v}</div>
              <div class="countdown-label">${labels[i]}</div>
            </div>`
          )
          .join('')}
      </div>
    `;
    },
  };

  handleEvent(e: CountdownEvent) {
    if (e.action === 'done') {
      console.log('Countdown finished!');
    }
  }
}
