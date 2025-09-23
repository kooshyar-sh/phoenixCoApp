import { NgFor, NgIf } from '@angular/common';
import { Component, Input, ElementRef, QueryList, ViewChildren, AfterViewInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { animate, inView } from 'motion';

interface Token {
  name: string;
  symbol: string;
  logo: string;
}

@Component({
  selector: 'app-token-select-modal',
  templateUrl: './token-select-modal.component.html',
  styleUrls: ['./token-select-modal.component.scss'],
  standalone: true,
  imports: [FormsModule, NgFor],
})
export class TokenSelectModalComponent implements AfterViewInit {
  @Input() tokens: Token[] = [];
  searchText = '';

  @ViewChildren('tokenItem') tokenItems!: QueryList<ElementRef>;

  constructor(public activeModal: NgbActiveModal) {}

  ngAfterViewInit() {
    this.observeInView();
  }

  filteredTokens(): Token[] {
    if (!this.searchText.trim()) return this.tokens;
    return this.tokens.filter(
      (t) =>
        t.name.toLowerCase().includes(this.searchText.toLowerCase()) ||
        t.symbol.toLowerCase().includes(this.searchText.toLowerCase())
    );
  }

  selectToken(token: Token) {
    this.activeModal.close(token); // انتخاب و بستن مدال
  }

  private observeInView() {
    this.tokenItems.forEach((token) => {
      inView(
        token.nativeElement,
        (el: Element, entry: IntersectionObserverEntry) => {
          if (entry.isIntersecting) {
            // ظاهر شدن با انیمیشن
            animate(el as any, { opacity: 1, transform: 'translateY(0px)' }, { duration: 0.5 });
          } else {
            // حالت اولیه
            animate(el as any, { opacity: 0, transform: 'translateY(20px)' }, { duration: 0 });
          }
        },
        { margin: '0px 0px -50px 0px' }
      );
    });
  }
}
