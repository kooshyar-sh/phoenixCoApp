import { NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss'],
  imports: [FormsModule, NgIf],
})
export class DashboardComponent {
  profileImage = '../../../assets/images/profile.jpg';
  username = 'kooshyar.sh';
  editedUsername = this.username;
  email = 'skooshya73@gmail.com';
  level = 3;
  progress = 65; 
  
  editingName = false;
  changesMade = false;

  enableEditName() {
    this.editingName = !this.editingName;
    // وقتی از حالت ادیت خارج شد مقدار ریست بشه
    if (!this.editingName) {
      this.editedUsername = this.username;
      this.changesMade = false;
    }
  }

  get usernameWidth() {
    const min = 130; // px
    const charWidth = 8; // تقریبی برای هر کاراکتر
    return Math.max(min, this.editedUsername.length * charWidth) + 'px';
  }

  onUsernameChange() {
    this.changesMade = this.editedUsername !== this.username;
  }

  onAvatarChange(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files[0]) {
      const reader = new FileReader();
      reader.onload = (e: any) => {
        this.profileImage = e.target.result;
        this.changesMade = true;
      };
      reader.readAsDataURL(input.files[0]);
    }
  }

  saveChanges() {
    if (this.editingName) {
      this.username = this.editedUsername;
      this.editingName = false;
    }
    this.changesMade = false;
    // اینجا میشه آپدیت به API فرستاد
  }
}
