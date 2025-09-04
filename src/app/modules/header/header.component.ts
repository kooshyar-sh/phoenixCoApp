import { Component, OnInit } from '@angular/core';
import { DropdownDirective } from '../shared/directives/dropdown/dropdown.directive';
import { UserMenuComponent } from '../userMenu/user-menu.component';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
  imports: [DropdownDirective, UserMenuComponent]
})
export class HeaderComponent implements OnInit {
  isMenuOpen = false;
  isDarkMode = true;

  activeTab: 'defi' | 'cefi' = 'defi';


  constructor() {}

  toggleTheme() {
    this.isDarkMode = !this.isDarkMode;
    document.body.classList.toggle('light-theme', !this.isDarkMode);
    document.body.classList.toggle('dark-theme', this.isDarkMode);
  }

  ngOnInit(): void {}
}
