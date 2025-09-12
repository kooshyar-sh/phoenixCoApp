import { Component, ContentChild, HostListener, Input, TemplateRef } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-marquee',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './marquee.component.html',
  styleUrls: ['./marquee.component.scss']
})
export class MarqueeComponent {
  @Input() speed: number = 60 ;
  @Input() pauseOnHover: boolean = true;

  isHovered = false;

  @ContentChild(TemplateRef) contentTemplate!: TemplateRef<any>;

  @HostListener('mouseenter')
  onMouseEnter() {
    if (this.pauseOnHover) this.isHovered = true;
  }

  @HostListener('mouseleave')
  onMouseLeave() {
    this.isHovered = false;
  }
}
