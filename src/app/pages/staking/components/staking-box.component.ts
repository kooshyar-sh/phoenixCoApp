import { DecimalPipe, NgClass } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-staking-box',
  templateUrl: './staking-box.component.html',
  styleUrls: ['./staking-box.component.scss'],
  standalone: true,
  imports: [DecimalPipe, NgClass],
})
export class StakingBoxComponent {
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
}
