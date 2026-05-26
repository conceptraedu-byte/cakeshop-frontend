import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Navbar } from '../../components/navbar/navbar';

interface ProductItem {
  name: string;
  category: string;
  description: string;
  emoji: string;
  price: string;
  rating: string;
  badge: string | null;
  gradient: string;
}

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, FormsModule, Navbar],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css'
})
export class ProductList implements OnInit {
  // All patisserie products catalog (12 premium items)
  allProducts: ProductItem[] = [
    {
      name:        'Raspberry Bliss',
      category:    'Cakes',
      description: 'Layers of raspberry compote & mascarpone cream, draped in mirror glaze.',
      emoji:       '🎂',
      price:       '1,450',
      rating:      '4.9',
      badge:       'Bestseller',
      gradient:    'linear-gradient(135deg, #FAD6CD, #F3C0B4)',
    },
    {
      name:        'Velvet Truffle',
      category:    'Cakes',
      description: 'Dark chocolate ganache cake with velvety layers & cocoa-dusted truffles.',
      emoji:       '🍫',
      price:       '1,850',
      rating:      '5.0',
      badge:       'Chef\'s Pick',
      gradient:    'linear-gradient(135deg, #E6D7CB, #C8B3A4)',
    },
    {
      name:        'Mango Cloud',
      category:    'Cakes',
      description: 'Airy chiffon cake soaked in mango syrup with fresh alphonso cream.',
      emoji:       '🥭',
      price:       '1,250',
      rating:      '4.8',
      badge:       'Limited',
      gradient:    'linear-gradient(135deg, #FCF1D6, #F6DEAC)',
    },
    {
      name:        'Strawberry Garden',
      category:    'Cakes',
      description: 'Vanilla sponge piled high with fresh strawberries & whipped chantilly.',
      emoji:       '🍓',
      price:       '1,350',
      rating:      '4.7',
      badge:       null,
      gradient:    'linear-gradient(135deg, #FAD6CD, #ECA698)',
    },
    {
      name:        'Classic Brownie',
      category:    'Brownies',
      description: 'Our legendary fudge brownie made with premium rich Belgian chocolate.',
      emoji:       '🍰',
      price:       '180',
      rating:      '4.9',
      badge:       'Legendary',
      gradient:    'linear-gradient(135deg, #E6D7CB, #C8B3A4)',
    },
    {
      name:        'Walnut Fudge',
      category:    'Brownies',
      description: 'Chewy chocolate brownie loaded with toasted walnuts & fudge topping.',
      emoji:       '🧁',
      price:       '220',
      rating:      '4.8',
      badge:       'Classic',
      gradient:    'linear-gradient(135deg, #E6D7CB, #C8B3A4)',
    },
    {
      name:        'Pistachio Dreams',
      category:    'Pastries',
      description: 'Persian-inspired pistachio cake with rosewater buttercream & edible gold.',
      emoji:       '🌹',
      price:       '1,650',
      rating:      '4.9',
      badge:       'New',
      gradient:    'linear-gradient(135deg, #E8F3F1, #BCD8D2)',
    },
    {
      name:        'Lemon Sunshine',
      category:    'Pastries',
      description: 'Zesty lemon curd cake with Swiss meringue buttercream & candied lemon.',
      emoji:       '🍋',
      price:       '1,150',
      rating:      '4.8',
      badge:       null,
      gradient:    'linear-gradient(135deg, #FCF8E3, #EBE1B8)',
    },
    {
      name:        'Chocolate Macaron',
      category:    'Macarons',
      description: 'Delicate french meringue shell sandwiched with deep dark cocoa ganache.',
      emoji:       '🍪',
      price:       '120',
      rating:      '4.8',
      badge:       'Popular',
      gradient:    'linear-gradient(135deg, #EADDF3, #D4BEED)',
    },
    {
      name:        'Salted Caramel Tart',
      category:    'Pastries',
      description: 'Crisp pastry shell filled with rich caramel and silky dark chocolate glaze.',
      emoji:       '🥧',
      price:       '250',
      rating:      '4.7',
      badge:       null,
      gradient:    'linear-gradient(135deg, #FCF1D6, #F6DEAC)',
    },
    {
      name:        'Dark Almond Bar',
      category:    'Chocolates',
      description: 'Handcrafted single-origin 70% dark chocolate bar embedded with salted almonds.',
      emoji:       '🍫',
      price:       '350',
      rating:      '4.9',
      badge:       'Handcrafted',
      gradient:    'linear-gradient(135deg, #E6D7CB, #C8B3A4)',
    },
    {
      name:        'Rosewater Assortment',
      category:    'Chocolates',
      description: 'A beautiful luxury gift box of milk and white chocolates infused with rose.',
      emoji:       '🎁',
      price:       '850',
      rating:      '4.8',
      badge:       'Gift Box',
      gradient:    'linear-gradient(135deg, #FAD6CD, #F3C0B4)',
    }
  ];

  // Filtering State
  selectedCategory = 'All';
  searchQuery = '';
  filteredProducts: ProductItem[] = [];

  ngOnInit(): void {
    window.scrollTo(0, 0);
    this.filterProducts();
  }

  selectCategory(category: string): void {
    this.selectedCategory = category;
    this.filterProducts();
  }

  filterProducts(): void {
    this.filteredProducts = this.allProducts.filter(product => {
      const matchesCategory = this.selectedCategory === 'All' || product.category === this.selectedCategory;
      const matchesSearch = product.name.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
                            product.description.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
                            product.category.toLowerCase().includes(this.searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }

  addToCart(product: ProductItem): void {
    console.log('Added to cart:', product.name);
    alert(`Added ${product.name} to cart! 🛒`);
  }
}
