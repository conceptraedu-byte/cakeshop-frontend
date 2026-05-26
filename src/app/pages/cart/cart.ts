import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Navbar } from '../../components/navbar/navbar';
@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, Navbar],
  templateUrl: './cart.html',
  styleUrl: './cart.css',
})
export class Cart {

  cartItems = [
    {
      name: 'Strawberry Dream Cake',
      weight: '1 KG',
      price: 899,
      quantity: 1,
      image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?q=80&w=1200&auto=format&fit=crop'
    },
    {
      name: 'Chocolate Fantasy',
      weight: '2 KG',
      price: 1299,
      quantity: 1,
      image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=1200&auto=format&fit=crop'
    }
  ];

}