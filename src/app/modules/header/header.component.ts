import { AfterViewInit, Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { DropdownDirective } from '../shared/directives/dropdown/dropdown.directive';
import { UserMenuComponent } from '../userMenu/user-menu.component';
import { MasterService } from '../../core/services/master.service';
import { Router, RouterModule } from '@angular/router';
import { SearchBarComponent } from '../shared/components/search-bar/search-bar.component';
import { AssetsMenuComponent } from '../assets-menu/assets-menu.component';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
  standalone: true,
  imports: [
    DropdownDirective, 
    UserMenuComponent, 
    RouterModule,
    SearchBarComponent,
    AssetsMenuComponent
  ]
})
export class HeaderComponent implements OnInit , AfterViewInit{
  isMenuOpen = false;
  isDarkMode = true;

  // activeTab: 'defi' | 'cefi' = 'cefi';

  public headerHeight: number = 0;

  @ViewChild('stickyMenu') stickyMenu!: ElementRef;
  @ViewChild('observerTrigger') observerTrigger!: ElementRef;
  private observer!: IntersectionObserver;


  constructor(public master: MasterService, private router: Router) {}

  toggleTheme() {
    this.isDarkMode = !this.isDarkMode;
    document.body.classList.toggle('light-theme', !this.isDarkMode);
    document.body.classList.toggle('dark-theme', this.isDarkMode);
  }

  toggleMenu() {
  this.isMenuOpen = !this.isMenuOpen;
}

closeMenu() {
  this.isMenuOpen = false;
}

  ngOnInit(): void {}

  ngAfterViewInit(): void {
    this.headerHeight = this.stickyMenu.nativeElement.offsetHeight;

    this.master.setHeaderMenuHeight(this.headerHeight);

          this.observer = new IntersectionObserver(
        ([entry]) => {
          const isVisible = entry.isIntersecting;
          const el = this.stickyMenu.nativeElement as HTMLElement;

          if (!isVisible) {
            el.classList.add('fixed');
          } else {
            el.classList.remove('fixed');
          }
        },
        {
          threshold: 0.1
        }
      );

      this.observer.observe(this.observerTrigger.nativeElement);
  }

  goToUserPanel() {
    this.router.navigate(['/user']);
  }
}
