import { Component, HostListener, Inject, OnInit, PLATFORM_ID, ChangeDetectionStrategy } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'scroll-top-btn',
  templateUrl: './scroll-top-btn.component.html',
  styleUrls: ['./scroll-top-btn.component.scss'],
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ScrollTopBtnComponent implements OnInit {
  private readonly isBrowser: boolean;
  private scrollTopButton: HTMLElement | null = null;
  private progressIndicator: HTMLElement | null = null;
  private throttleTimeout: number | null = null;

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
    this.isBrowser = isPlatformBrowser(platformId);
  }

  ngOnInit(): void {
    if (!this.isBrowser) return;

    this.scrollTopButton = document.getElementById('scroll-top');
    this.progressIndicator = document.getElementById('progress-indicator');
  }

  @HostListener('window:scroll', [])
  onScroll(): void {
    if (!this.isBrowser || this.throttleTimeout !== null) return;

    this.throttleTimeout = window.setTimeout(() => {
      this.handleScroll();
      this.throttleTimeout = null;
    }, 50);
  }

  private handleScroll(): void {
    if (!this.scrollTopButton || !this.progressIndicator) return;

    const scrollY = window.scrollY;

    if (scrollY > 400) {
      this.scrollTopButton.classList.add('show');

      const docHeight = document.documentElement.scrollHeight;
      const winHeight = window.innerHeight;
      const progress = (scrollY / (docHeight - winHeight)) * 214;
      this.progressIndicator.setAttribute('style', `stroke-dasharray: ${progress}, 400`);
    } else {
      this.scrollTopButton.classList.remove('show');
    }
  }

  scrollToTop(event: Event): void {
    if (!this.isBrowser) return;
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
