import { Routes } from '@angular/router';
import { AssetsComponent } from './assets.component';
import { WalletComponent } from './components/wallet/wallet.component';
import { RewardsComponent } from './components/rewards/rewards.component';

export const ASSETS_ROUTES: Routes = [
  {
    path: '',
    component: AssetsComponent,
    children: [
      { path: '', redirectTo: 'wallet', pathMatch: 'full' },
      { path: 'wallet', component: WalletComponent },
      { path: 'rewards', component: RewardsComponent },
    ],
  },
];
