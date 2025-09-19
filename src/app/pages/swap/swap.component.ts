import { Component } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { TokenSelectModalComponent } from './components/tokenSelectModal/token-select-modal.component';

@Component({
  selector: 'app-swap',
  templateUrl: './swap.component.html',
})
export class SwapComponent {
  selectedFromToken: any = {
    name: 'Binance Coin',
    symbol: 'BNB',
    logo: '../../../assets/images/bnb.png',
  };

  selectedToToken: any = {
    name: 'Ethereum',
    symbol: 'ETH',
    logo: '../../../assets/images/eth.png',
  };

  tokens = [
    {
      name: 'Bitcoin',
      symbol: 'BTC',
      logo: '../../../assets/images/Bitcoin.svg.png',
    },
    { name: 'Ethereum', symbol: 'ETH', logo: '../../../assets/images/eth.png' },
    {
      name: 'Binance Coin',
      symbol: 'BNB',
      logo: '../../../assets/images/bnb.png',
    },
    { name: 'Tether', symbol: 'USDT', logo: '../../../assets/images/usdt.png' },
    {
      name: 'USD Coin',
      symbol: 'USDC',
      logo: '../../../assets/images/usdc.svg.png',
    },
  ];

  constructor(private modalService: NgbModal) {}

  openTokenModal(type: 'from' | 'to') {
    const modalRef = this.modalService.open(TokenSelectModalComponent, {
      centered: true,
      size: 'md',
    });
    modalRef.componentInstance.tokens = this.tokens;

    modalRef.result.then(
      (result) => {
        if (type === 'from') this.selectedFromToken = result;
        else this.selectedToToken = result;
      },
      () => {}
    );
  }

  /** 🔄 جابه‌جا کردن توکن‌های From و To */
  swapTokens() {
    const temp = this.selectedFromToken;
    this.selectedFromToken = this.selectedToToken;
    this.selectedToToken = temp;
  }
}
