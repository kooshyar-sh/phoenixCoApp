import { Component } from '@angular/core';
import { WalletComponent } from './components/wallet/wallet.component';

@Component({
  selector: 'app-assets',
  templateUrl: './assets.component.html',
  styleUrls: ['./assets.component.scss'],
  imports: [WalletComponent]
})
export class AssetsComponent {}
