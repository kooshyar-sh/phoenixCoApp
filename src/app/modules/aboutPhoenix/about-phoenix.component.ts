import { Component, TemplateRef, ViewChild } from '@angular/core';
import { CommonModule, NgFor } from '@angular/common';
import { NgbModal, NgbModalModule } from '@ng-bootstrap/ng-bootstrap';
import { ToastService } from '../shared/widgets/toast/toast.service';
import { DecryptedTextDirective } from '../shared/directives/decrypted-text/decrypted-text.directive';

@Component({
  selector: 'app-about-phoenix',
  standalone: true,
  imports: [CommonModule, NgbModalModule, DecryptedTextDirective, NgFor],
  templateUrl: './about-phoenix.component.html',
  styleUrls: ['./about-phoenix.component.scss'],
})
export class AboutPhoenixComponent {
  tokens = [
    {
      id: 'xphx',
      name: 'XPHX',
      logo: 'assets/images/logo.png',
      description: 'PhoenixCo token — infrastructure & utility token.',
      chains: [
        {
          name: 'BEP20 - Binance Smart Chain',
          address: '0x8729123aC749359144DB4396F8ecF32976f7A86e',
        },
        {
          name: 'POLYGON - MATIC',
          address: '0x7caa1e3bc7c0ce2edc83259cee54d91661246566',
        },
        {
          name: 'TRC20 - TRON Network',
          address: 'TKSeBTJ5BWsnxugryFjASCuzPiWdWTHdnw',
        },
        {
          name: 'SLP - BitcoinCash',
          address:
            '95ad948d454404fd7efe26789738da6d598f2718e141563c3ae17e84100e4417',
        },
      ],
    },
    {
      id: 'phsun',
      name: 'PHSUN',
      logo: 'assets/images/PHSUN.png',
      description: 'PHSUN token — community reward token (fake demo data).',
      chains: [
        {
          name: 'BEP20 - Binance Smart Chain',
          address: '0xPHsunBEP20AddressExample000000000000',
        },
        {
          name: 'ETH - Ethereum',
          address: '0xPHsunETHAddressExample000000000000000',
        },
      ],
    },
    {
      id: 'neosun',
      name: 'NEOSUN',
      logo: 'assets/images/NEOSUN.png',
      description: 'NEOSUN token — ecosystem token (demo).',
      chains: [
        {
          name: 'POLYGON - MATIC',
          address: '0xNEOSUNPolygonAddrExample0000000000',
        },
        {
          name: 'BEP20 - Binance Smart Chain',
          address: '0xNEOSUNBEP20AddrExample0000000000',
        },
      ],
    },
  ];

  selectedToken: any = null;
  @ViewChild('tokenModal', { static: true }) tokenModal!: TemplateRef<any>;

  constructor(
    private modalService: NgbModal,
    private toastService: ToastService
  ) {}

  // باز کردن مودال توکن
  openTokenModal(token: any) {
    this.selectedToken = token;
    this.modalService.open(this.tokenModal, { centered: true, size: 'lg' });
  }

  // کپی کردن به کلیپ‌بورد با Toast کاستوم
  copyToClipboard(text: string) {
    navigator.clipboard.writeText(text).then(
      () =>
        this.toastService.success('Copied successfully', {
          title: 'Clipboard',
        }),
      () => this.toastService.error('Copy failed', { title: 'Clipboard' })
    );
  }

  // گرفتن لینک اکسپلورر هر شبکه
  getExplorerLink(address: string, network: string): string {
    switch (network.toUpperCase()) {
      case 'BEP20 - BINANCE SMART CHAIN':
        return `https://bscscan.com/address/${address}`;
      case 'POLYGON - MATIC':
        return `https://polygonscan.com/address/${address}`;
      case 'ETH - ETHEREUM':
        return `https://etherscan.io/address/${address}`;
      case 'TRC20 - TRON NETWORK':
        return `https://tronscan.org/#/address/${address}`;
      case 'SLP - BITCOINCASH':
        return `https://blockchair.com/bitcoin-cash/address/${address}`;
      default:
        return '#';
    }
  }
}
