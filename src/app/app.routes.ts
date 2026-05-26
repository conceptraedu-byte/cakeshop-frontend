import { Routes } from '@angular/router';

import { Home } from './pages/home/home';
import { Cart } from './pages/cart/cart';
import { ProductList } from './pages/product-list/product-list';
import { Contact } from './pages/contact/contact';

export const routes: Routes = [

  {
    path: '',
    component: Home
  },

  {
    path: 'cart',
    component: Cart
  },

  {
    path: 'products',
    component: ProductList
  },

  {
    path: 'contact',
    component: Contact
  },

];