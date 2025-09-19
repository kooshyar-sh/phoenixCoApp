import { NgFor } from '@angular/common';
import { Component, Input } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

interface Token {
  name: string;
  symbol: string;
  logo: string;
}

@Component({
  selector: 'app-token-select-modal',
  templateUrl: './token-select-modal.component.html',
  imports: [FormsModule, NgFor],
})
export class TokenSelectModalComponent {
  @Input() tokens: Token[] = [];

  searchText = '';

  constructor(public activeModal: NgbActiveModal) {}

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
}
