import { NgClass } from '@angular/common';
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { MasterService } from '../../core/services/master.service';

@Component({
  selector: 'app-user-menu',
  templateUrl: './user-menu.component.html',
  styleUrls: ['./user-menu.component.scss'],
  standalone: true,
  imports: [NgClass, RouterModule],
})
export class UserMenuComponent {
  user = {
    name: 'John Doe',
    email: 'john.doe@example.com',
    level: 3,
    progress: 65, // درصد پیشرفت برای رسیدن به لول بعدی
    avatar: '../../../assets/images/profile.jpg',
    kyc: 'Advanced',
  };

  constructor(public master: MasterService) {}

  // افزایش سطح کاربر وقتی Progress پر بشه
  increaseProgress() {
    this.user.progress += 20;
    if (this.user.progress >= 100) {
      this.user.progress = 0;
      this.user.level++;
    }
  }
}
