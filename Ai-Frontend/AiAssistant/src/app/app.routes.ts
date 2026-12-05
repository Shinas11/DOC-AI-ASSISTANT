import { Routes } from '@angular/router';
import { HrSearch } from './hr-search/hr-search';

export const routes: Routes = [
    { path: '', redirectTo: 'search', pathMatch: 'full' }, // Default redirect
    { path: 'search', component: HrSearch },       // Route path
  ];