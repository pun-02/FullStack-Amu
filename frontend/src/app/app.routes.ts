
import { Routes } from '@angular/router';
import { Register } from './components/auth/register/register';
import { Login } from './components/auth/login/login';
import { AppLayout } from './components/layout/app-layout/app-layout';
import { Dashboard } from './components/dashboard/dashboard';
import { VulnerabilityList } from './components/vulnerabilities/vulnerability-list/vulnerability-list';
import { VulnerabilityDetails } from './components/vulnerabilities/vulnerability-details/vulnerability-details';
import { AddTestVulnerability } from './components/vulnerabilities/add-test-vulnerability/add-test-vulnerability';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },

  { path: 'login', component: Login },

  { path: 'register', component: Register },

  {
    path: '',
    component: AppLayout,
    children: [
      { path: 'dashboard', component: Dashboard },
      { path: 'vulnerabilities', component: VulnerabilityList },
      { path: 'vulnerabilities/add-test', component: AddTestVulnerability },
      { path: 'vulnerabilities/:cveId', component: VulnerabilityDetails }
    ]
  }
];

