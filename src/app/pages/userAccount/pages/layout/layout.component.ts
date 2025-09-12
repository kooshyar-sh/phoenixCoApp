import { Component, ElementRef, HostListener } from '@angular/core';
import { RouterModule, Router, NavigationEnd } from '@angular/router';
import { CommonModule } from '@angular/common';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './layout.component.html',
  styleUrls: ['./layout.component.scss']
})
export class LayoutComponent {
  currentRoute = '';
  sidebarOpen = false;

  constructor(private router: Router, private eRef: ElementRef) {
    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe((event: any) => {
        this.currentRoute = event.url;
        this.sidebarOpen = false; // بعد از کلیک روی لینک بسته شود
      });
  }

  toggleSidebar() {
    this.sidebarOpen = !this.sidebarOpen;
  }

  // بستن منو وقتی بیرونش کلیک بشه
  @HostListener('document:click', ['$event'])
  clickOutside(event: Event) {
    if (this.sidebarOpen && !this.eRef.nativeElement.contains(event.target)) {
      this.sidebarOpen = false;
    }
  }
}
