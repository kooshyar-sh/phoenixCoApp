import { Component, OnInit } from '@angular/core';
import { DropdownDirective } from '../shared/directives/dropdown/dropdown.directive';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
  imports: [DropdownDirective]
})
export class HeaderComponent implements OnInit {
  isMenuOpen = false;
  isDarkMode = true;

  constructor() {}

  toggleTheme() {
    this.isDarkMode = !this.isDarkMode;
    document.body.classList.toggle('light-theme', !this.isDarkMode);
    document.body.classList.toggle('dark-theme', this.isDarkMode);
  }

  ngOnInit(): void {}
}
