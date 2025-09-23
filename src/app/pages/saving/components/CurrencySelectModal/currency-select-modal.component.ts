import {
  Component,
  ElementRef,
  QueryList,
  ViewChildren,
  AfterViewInit,
} from '@angular/core';
import { NgClass, NgFor, NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { animate, inView } from 'motion';

@Component({
  selector: 'app-currency-select-modal',
  templateUrl: './currency-select-modal.component.html',
  styleUrls: ['./currency-select-modal.component.scss'],
  standalone: true,
  imports: [NgFor, NgIf, FormsModule, NgClass],
})
export class CurrencySelectModalComponent implements AfterViewInit {
  searchText = '';

  tokens = [
    { name: 'Bitcoin', symbol: 'BTC', logo: '../../../assets/images/Bitcoin.svg.png', apy: '5-7%' },
    { name: 'Ethereum', symbol: 'ETH', logo: '../../../assets/images/eth.png', apy: '6-9%' },
    { name: 'Binance Coin', symbol: 'BNB', logo: '../../../assets/images/bnb.png', apy: '7-10%' },
    { name: 'Tether', symbol: 'USDT', logo: '../../../assets/images/usdt.png', apy: '4-6%' },
    { name: 'USD Coin', symbol: 'USDC', logo: '../../../assets/images/usdc.svg.png', apy: '4-6%' },
    { name: 'Cardano', symbol: 'ADA', logo: '../../../assets/images/ada.png', apy: '6-8%' },
    { name: 'Cosmos', symbol: 'ATOM', logo: '../../../assets/images/atom.png', apy: '8-11%' },
    { name: 'Dogecoin', symbol: 'DOGE', logo: '../../../assets/images/doge.png', apy: '5-8%' },
    { name: 'iRTX', symbol: 'IRTX', logo: '../../../assets/images/irtx.png', apy: '7-12%' },
    { name: 'Polygon', symbol: 'MATIC', logo: '../../../assets/images/matic.png', apy: '6-9%' },
    { name: 'Neosun', symbol: 'NEOSUN', logo: '../../../assets/images/NEOSUN.png', apy: '9-12%' },
    { name: 'PHDAO', symbol: 'PHDAO', logo: '../../../assets/images/phdao.png', apy: '7-10%' },
    { name: 'TRON', symbol: 'TRX', logo: '../../../assets/images/trx.png', apy: '6-8%' },
    { name: 'Phoenix', symbol: 'XPHX', logo: '../../../assets/images/XPHX.png', apy: '10-14%' },
    { name: 'XRP', symbol: 'XRP', logo: '../../../assets/images/xrp.png', apy: '5-7%' },
    { name: 'Tezos', symbol: 'XTZ', logo: '../../../assets/images/xtz.png', apy: '7-9%' },
    { name: 'Zilliqa', symbol: 'ZIL', logo: '../../../assets/images/zil.png', apy: '6-8%' },
  ];

  @ViewChildren('tokenItem') tokenItems!: QueryList<ElementRef>;

  constructor(public activeModal: NgbActiveModal) {}

  ngAfterViewInit() {
    this.observeInView();
  }

  filteredTokens() {
    return this.tokens.filter(
      (t) =>
        t.name.toLowerCase().includes(this.searchText.toLowerCase()) ||
        t.symbol.toLowerCase().includes(this.searchText.toLowerCase())
    );
  }

  selectToken(token: any) {
    this.activeModal.close(token);
  }

  getYieldBadgeClass(apy: string): string {
    const [min] = apy.replace('%', '').split('-').map((v) => parseInt(v.trim(), 10));
    if (min <= 6) return 'badge-yield-mid';
    if (min <= 9) return 'badge-yield-low';
    return 'badge-yield-high';
  }

  private observeInView() {
  this.tokenItems.forEach((token) => {
    inView(
      token.nativeElement,
      (el: Element, entry: IntersectionObserverEntry) => {
        if (entry.isIntersecting) {
          animate(el as any, { opacity: 1, transform: 'translateY(0px)' }, { duration: 0.5 });
        } else {
          animate(el as any, { opacity: 0, transform: 'translateY(20px)' }, { duration: 0 });
        }
      },
      { margin: '0px 0px -50px 0px' }
    );
  });
}

}
