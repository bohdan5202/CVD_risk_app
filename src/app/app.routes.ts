import type { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'home',
    loadComponent: () => import('./home/home.page').then((m) => m.HomePage),
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
  {
    path: 'report',
    loadComponent: () => import('./report/report.page').then((m) => m.ReportPage),
  },
  {
    path: 'biomarkers',
    loadComponent: () => import('./biomarkers/biomarkers.page').then((m) => m.BiomarkersPage),
  },
];
