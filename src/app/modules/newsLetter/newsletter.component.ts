import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-newsletter',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './newsletter.component.html',
  styleUrls: ['./newsletter.component.scss']
})
export class NewsletterComponent {
  email: string = '';

  subscribe() {
    if (!this.email) {
      alert('Please enter your email.');
      return;
    }
    // اینجا می‌تونی API خودتو صدا بزنی
    alert('Subscribed with: ' + this.email);
    this.email = '';
  }
}
