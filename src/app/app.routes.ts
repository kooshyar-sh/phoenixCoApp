import { Routes } from '@angular/router';
import { MasterComponent } from './components/master-component/master.component';

export const routes: Routes = [
  {
    path: '',
    component: MasterComponent,
    children: [
      {
        path: '',
        pathMatch: 'full',
        loadChildren: () =>
          import('./pages/home/home.routes').then(m => m.HOME_ROUTES)
      },
      {
        path: 'about',
        loadComponent: () =>
          import('./pages/about/about.component').then(c => c.AboutComponent)
      },
      {
        path: 'contact',
        loadComponent: () =>
          import('./pages/contact/contact.component').then(c => c.ContactComponent)
      },
      {
        path: 'staking',
        loadComponent: () =>
          import('./pages/staking/staking.component').then(c => c.StakingComponent)
      },
      {
        path: 'saving',
        loadComponent: () =>
          import('./pages/saving/saving.component').then(c => c.SavingComponent)
      },
      
      {
        path: 'swap',
        loadComponent: () =>
          import('./pages/swap/swap.component').then(c => c.SwapComponent)
      },
      {
        path: 'user',
        loadChildren: () =>
          import('./pages/userAccount/user-account.routes').then(m => m.USER_ACCOUNT_ROUTES)
      },
      {
        path: 'casino',
        loadComponent: () =>
          import('./pages/casino/casino.component').then(c => c.CasinoComponent)
      }
    ]
  },
  { path: '**', redirectTo: '' }
];
