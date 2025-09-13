import { Routes } from '@angular/router';

export const USER_ACCOUNT_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/layout/layout.component').then((c) => c.LayoutComponent),
    children: [
      {
        path: '',
        pathMatch: 'full',
        loadComponent: () =>
          import('./pages/dashboard/dashboard.component').then(
            (c) => c.DashboardComponent
          ),
      },
      {
        path: 'profile',
        loadComponent: () =>
          import('./pages/profile/profile.component').then(
            (c) => c.ProfileComponent
          ),
      },
      {
        path: 'security',
        loadComponent: () =>
          import('./pages/secuity/security.component').then(
            (c) => c.SecurityComponent
          ),
      },
      {
        path: 'identification',
        loadComponent: () =>
          import('./pages/identification/identification.component').then(
            (c) => c.IdentificationComponent
          ),
      },
      {
        path: 'referral',
        loadComponent: () =>
          import('./pages/referral/referral.component').then(
            (c) => c.ReferralComponent
          ),
      },
      {
        path: 'settings',
        loadComponent: () =>
          import('./pages/settings/settings.component').then(
            (c) => c.SettingsComponent
          ),
      },
      {
        path: '**',
        redirectTo: '',
      },
    ],
  },
];
