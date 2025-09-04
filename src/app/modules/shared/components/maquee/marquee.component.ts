import { Component, Input, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-marquee',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './marquee.component.html',
  styleUrls: ['./marquee.component.scss']
})
export class MarqueeComponent {
  @Input() speed: number = 30;   
  @Input() pauseOnHover: boolean = true;

  isHovered = false;

  @HostListener('mouseenter')
  onMouseEnter() {
    if (this.pauseOnHover) this.isHovered = true;
  }

  @HostListener('mouseleave')
  onMouseLeave() {
    this.isHovered = false;
  }
}
