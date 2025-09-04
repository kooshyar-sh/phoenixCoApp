import { Component } from '@angular/core';

@Component({
  selector: 'app-user-menu',
  templateUrl: './user-menu.component.html',
  styleUrls: ['./user-menu.component.scss'],
  standalone: true
})
export class UserMenuComponent {
  user = {
    name: 'John Doe',
    email: 'john.doe@example.com',
    level: 3,
    progress: 65, // درصد پیشرفت برای رسیدن به لول بعدی
    avatar: '../../../assets/images/profile.jpg'
  };

  // افزایش سطح کاربر وقتی Progress پر بشه
  increaseProgress() {
    this.user.progress += 20;
    if (this.user.progress >= 100) {
      this.user.progress = 0;
      this.user.level++;
    }
  }
}
