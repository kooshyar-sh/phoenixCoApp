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
    {
      name: 'Ethereum',
      symbol: 'ETH',
      logo: '../../../assets/images/eth.png',
    },
    {
      name: 'Binance Coin',
      symbol: 'BNB',
      logo: '../../../assets/images/bnb.png',
    },
    {
      name: 'Tether',
      symbol: 'USDT',
      logo: '../../../assets/images/usdt.png',
    },
    {
      name: 'USD Coin',
      symbol: 'USDC',
      logo: '../../../assets/images/usdc.svg.png',
    },
    {
      name: 'Cardano',
      symbol: 'ADA',
      logo: '../../../assets/images/ada.png',
    },
    {
      name: 'Cosmos',
      symbol: 'ATOM',
      logo: '../../../assets/images/atom.png',
    },
    {
      name: 'Dogecoin',
      symbol: 'DOGE',
      logo: '../../../assets/images/doge.png',
    },
    {
      name: 'iRTX',
      symbol: 'IRTX',
      logo: '../../../assets/images/irtx.png',
    },
    {
      name: 'Polygon',
      symbol: 'MATIC',
      logo: '../../../assets/images/matic.png',
    },
    {
      name: 'Neosun',
      symbol: 'NEOSUN',
      logo: '../../../assets/images/NEOSUN.png',
    },
    {
      name: 'PHDAO',
      symbol: 'PHDAO',
      logo: '../../../assets/images/phdao.png',
    },
    {
      name: 'TRON',
      symbol: 'TRX',
      logo: '../../../assets/images/trx.png',
    },
    {
      name: 'Phoenix',
      symbol: 'XPHX',
      logo: '../../../assets/images/XPHX.png',
    },
    {
      name: 'XRP',
      symbol: 'XRP',
      logo: '../../../assets/images/xrp.png',
    },
    {
      name: 'Tezos',
      symbol: 'XTZ',
      logo: '../../../assets/images/xtz.png',
    },
    {
      name: 'Zilliqa',
      symbol: 'ZIL',
      logo: '../../../assets/images/zil.png',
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
