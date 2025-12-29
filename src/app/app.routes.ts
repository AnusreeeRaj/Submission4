import { Routes } from '@angular/router';
import { Products } from './product/product';
import { SingleView } from './single-view/single-view';
import { Home } from './home/home';

export const routes: Routes = [
  { path: '', component: Products },
  { path: 'single-view/:id', component: SingleView },
  { path: 'home', component: Home }
];
