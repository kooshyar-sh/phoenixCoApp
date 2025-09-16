import {
  Component,
  ElementRef,
  HostListener,
  ViewChild,
  AfterViewInit,
  OnInit,
} from '@angular/core';
import { RouterModule, Router, NavigationEnd } from '@angular/router';
import { CommonModule } from '@angular/common';
import { filter } from 'rxjs/operators';
import { MasterService } from '../../../../core/services/master.service';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './layout.component.html',
  styleUrls: ['./layout.component.scss'],
})
export class LayoutComponent implements AfterViewInit, OnInit {
  currentRoute = '';
  sidebarOpen = false;

  public sideBarTopPosition: string = '';

  @ViewChild('chevronIcon') chevronIcon!: ElementRef;

  constructor(
    private router: Router,
    private eRef: ElementRef,
    public master: MasterService
  ) {
    this.router.events
      .pipe(filter((event) => event instanceof NavigationEnd))
      .subscribe((event: any) => {
        this.currentRoute = event.url;
        this.sidebarOpen = false; // بعد از کلیک روی لینک بسته شود
      });
  }

  ngAfterViewInit() {
    // لحظه اول → انیمیشن اجرا شود
    if (this.chevronIcon) {
      const icon = this.chevronIcon.nativeElement;
      icon.classList.add('animate-chevron');
    }
  }

  ngOnInit(): void {
    this.updatePositions();
  }

  @HostListener('window:scroll', ['$event'])
  onScroll(event: Event): void {
    this.sideBarTopPosition = this.master.headerHeight + 20 + 'px';
  }

  updatePositions(): void {
    this.sideBarTopPosition = this.master.headerHeight + 'px';
  }

  toggleSidebar() {
    if (this.sidebarOpen) {
      this.runCloseAnimation(); // اگه بازه → بستن با انیمیشن
    }
    this.sidebarOpen = !this.sidebarOpen;
  }

  closeSidebar() {
    if (this.sidebarOpen) {
      this.sidebarOpen = false;
      this.runCloseAnimation();
    }
  }

  private runCloseAnimation() {
    const icon = this.chevronIcon?.nativeElement;
    if (icon) {
      icon.classList.remove('animate-chevron'); // حذف کلاس
      void icon.offsetWidth; // ری‌فورس
      icon.classList.add('animate-chevron'); // دوباره اضافه کن
    }
  }

  // بستن منو وقتی بیرون کلیک بشه
  @HostListener('document:click', ['$event'])
  clickOutside(event: Event) {
    if (this.sidebarOpen && !this.eRef.nativeElement.contains(event.target)) {
      this.sidebarOpen = false;

      // وقتی بیرون کلیک شد و بسته شد → انیمیشن بزنه
      const icon = this.chevronIcon?.nativeElement;
      if (icon) {
        icon.classList.remove('animate-chevron');
        void icon.offsetWidth;
        icon.classList.add('animate-chevron');
      }
    }
  }
}
