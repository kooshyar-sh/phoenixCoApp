import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about-phoenix',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about-phoenix.component.html',
  styleUrls: ['./about-phoenix.component.scss']
})
export class AboutPhoenixComponent {

  copyToClipboard(text: string) {
    navigator.clipboard.writeText(text).then(() => {
      alert('Copied to clipboard: ' + text);
    });
  }
}
