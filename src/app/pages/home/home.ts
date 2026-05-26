import {
  Component,
  OnInit,
  OnDestroy,
  AfterViewInit,
  ElementRef,
  ViewChild,
  ViewChildren,
  QueryList,
  HostListener
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Navbar } from '../../components/navbar/navbar';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [Navbar, CommonModule, FormsModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit, AfterViewInit, OnDestroy {

  // ── State ──────────────────────────────────────────
  heroVisible      = false;
  featuredVisible  = false;
  catVisible       = false;
  whyVisible       = false;
  testiVisible     = false;
  statsVisible     = false;

  emailInput = '';

  // ── ViewChild refs for intersection observer ───────
  @ViewChild('cakeScene')    cakeScene!:     ElementRef<HTMLElement>;
  @ViewChild('cakeWrap')     cakeWrap!:      ElementRef<HTMLElement>;
  @ViewChild('featuredHeader') featuredHeader!: ElementRef<HTMLElement>;
  @ViewChild('catHeader')    catHeader!:     ElementRef<HTMLElement>;
  @ViewChild('whyLeft')      whyLeft!:       ElementRef<HTMLElement>;
  @ViewChild('testiHeader')  testiHeader!:   ElementRef<HTMLElement>;

  private observer!:     IntersectionObserver;
  private mouseMoveHandler!: (e: MouseEvent) => void;

  // ── Data ───────────────────────────────────────────
  featuredCakes = [
    {
      name:        'Raspberry Bliss',
      category:    'Signature Cake',
      description: 'Layers of raspberry compote & mascarpone cream, draped in mirror glaze.',
      emoji:       '🎂',
      price:       '1,450',
      rating:      '4.9',
      badge:       'Bestseller',
      gradient:    'linear-gradient(135deg, #FAD6CD, #F3C0B4)',
    },
    {
      name:        'Velvet Truffle',
      category:    'Premium Cake',
      description: 'Dark chocolate ganache cake with velvety layers & cocoa-dusted truffles.',
      emoji:       '🍫',
      price:       '1,850',
      rating:      '5.0',
      badge:       'Chef\'s Pick',
      gradient:    'linear-gradient(135deg, #E6D7CB, #C8B3A4)',
    },
    {
      name:        'Mango Cloud',
      category:    'Seasonal Special',
      description: 'Airy chiffon cake soaked in mango syrup with fresh alphonso cream.',
      emoji:       '🥭',
      price:       '1,250',
      rating:      '4.8',
      badge:       'Limited',
      gradient:    'linear-gradient(135deg, #FCF1D6, #F6DEAC)',
    },
    {
      name:        'Strawberry Garden',
      category:    'Celebration Cake',
      description: 'Vanilla sponge piled high with fresh strawberries & whipped chantilly.',
      emoji:       '🍓',
      price:       '1,350',
      rating:      '4.7',
      badge:       null,
      gradient:    'linear-gradient(135deg, #FAD6CD, #ECA698)',
    },
    {
      name:        'Pistachio Dreams',
      category:    'Artisan Cake',
      description: 'Persian-inspired pistachio cake with rosewater buttercream & edible gold.',
      emoji:       '🌹',
      price:       '1,650',
      rating:      '4.9',
      badge:       'New',
      gradient:    'linear-gradient(135deg, #E8F3F1, #BCD8D2)',
    },
    {
      name:        'Lemon Sunshine',
      category:    'Classic Cake',
      description: 'Zesty lemon curd cake with Swiss meringue buttercream & candied lemon.',
      emoji:       '🍋',
      price:       '1,150',
      rating:      '4.8',
      badge:       null,
      gradient:    'linear-gradient(135deg, #FCF8E3, #EBE1B8)',
    },
  ];

  categories = [
    { emoji: '🎂', name: 'Custom Cakes',   count: 24, gradient: 'linear-gradient(135deg, #FAD6CD, #ECA698)' },
    { emoji: '🧁', name: 'Cupcakes',        count: 18, gradient: 'linear-gradient(135deg, #EADDF3, #D4BEED)' },
    { emoji: '🍰', name: 'Pastries',        count: 32, gradient: 'linear-gradient(135deg, #FCF1D6, #F6DEAC)' },
    { emoji: '🍫', name: 'Chocolates',      count: 15, gradient: 'linear-gradient(135deg, #E6D7CB, #C8B3A4)' },
    { emoji: '🌸', name: 'Wedding Cakes',   count: 12, gradient: 'linear-gradient(135deg, #FAD6CD, #F3C0B4)' },
    { emoji: '🎁', name: 'Gift Boxes',      count: 8,  gradient: 'linear-gradient(135deg, #E8F3F1, #BCD8D2)' },
  ];

  perks = [
    {
      icon:  '🌿',
      bg:    'linear-gradient(135deg, #E8F3F1, #BCD8D2)',
      title: '100% Natural Ingredients',
      body:  'No preservatives, no artificial colours. Only the purest seasonal produce.',
    },
    {
      icon:  '👨‍🍳',
      bg:    'linear-gradient(135deg, #FCF1D6, #F6DEAC)',
      title: 'Expert Pastry Chefs',
      body:  'Our team has trained at renowned patisseries across Europe and India.',
    },
    {
      icon:  '🚚',
      bg:    'linear-gradient(135deg, #E8F3F1, #BCD8D2)',
      title: 'Same-Day Delivery',
      body:  'Order before 12pm and receive your cake the very same day, guaranteed.',
    },
    {
      icon:  '✏️',
      bg:    'linear-gradient(135deg, #FAD6CD, #ECA698)',
      title: 'Fully Customisable',
      body:  'Every cake can be tailored — flavour, design, message, tiers & dietary needs.',
    },
    {
      icon:  '📦',
      bg:    'linear-gradient(135deg, #EADDF3, #D4BEED)',
      title: 'Luxury Packaging',
      body:  'Gift-ready boxes with ribbon, personalised message card & temperature lining.',
    },
    {
      icon:  '❤️',
      bg:    'linear-gradient(135deg, #FAD6CD, #F3C0B4)',
      title: 'Made with Love',
      body:  'Each order is handcrafted individually — never mass-produced, always personal.',
    },
  ];

  testimonials = [
    {
      quote:   'The wedding cake was an absolute dream. Our guests couldn\'t stop talking about how stunning and delicious it was!',
      name:    'Priya Mehta',
      title:   'Bride, Mumbai',
      initials: 'PM',
    },
    {
      quote:   'Ordered a custom birthday cake and the attention to detail was mind-blowing. Sweet Delights is the only bakery I trust.',
      name:    'Aryan Shah',
      title:   'Regular Customer',
      initials: 'AS',
    },
    {
      quote:   'Same-day delivery, incredible flavours, gorgeous presentation. Exactly what premium should mean. 5 stars always.',
      name:    'Kavya Nair',
      title:   'Food Blogger',
      initials: 'KN',
    },
    {
      quote:   'The Velvet Truffle cake is out of this world. Rich, decadent and the portion sizes are generous. Worth every rupee.',
      name:    'Rahul Patel',
      title:   'Corporate Client',
      initials: 'RP',
    },
    {
      quote:   'They accommodated my daughter\'s dairy-free requirements without compromising an ounce of flavour. Truly impressed.',
      name:    'Anita Desai',
      title:   'Parent, Pune',
      initials: 'AD',
    },
    {
      quote:   'The packaging alone is worth the price. Opened the box and my jaw dropped — before I even tasted it!',
      name:    'Vikram Joshi',
      title:   'Gifting Specialist',
      initials: 'VJ',
    },
  ];

  statsData = [
    { icon: '🏆', value: '10+',  label: 'Years of Artisanal Baking' },
    { icon: '🎂', value: '12k+', label: 'Cakes Delivered' },
    { icon: '⭐', value: '4.9',  label: 'Average Rating' },
    { icon: '❤️', value: '98%',  label: 'Repeat Customers' },
  ];

  // ── Lifecycle ──────────────────────────────────────
  constructor(private el: ElementRef, private router: Router) {}

  ngOnInit(): void {
    // Trigger hero entrance after a short delay
    setTimeout(() => (this.heroVisible = true), 150);
  }

  ngAfterViewInit(): void {
    this.initParallax();
    this.initScrollObserver();
  }

  ngOnDestroy(): void {
    window.removeEventListener('mousemove', this.mouseMoveHandler);
    if (this.observer) this.observer.disconnect();
  }

  // ── Parallax mouse tilt ────────────────────────────
  private initParallax(): void {
    const scene = this.cakeScene?.nativeElement;
    const wrap  = this.cakeWrap?.nativeElement;
    if (!scene) return;

    const floaters = this.el.nativeElement.querySelectorAll('.floater');

    this.mouseMoveHandler = (e: MouseEvent) => {
      const cx = window.innerWidth  / 2;
      const cy = window.innerHeight / 2;
      const rx = (e.clientY - cy) / 30;
      const ry = (cx - e.clientX) / 30;

      if (wrap) {
        wrap.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`;
      }

      floaters.forEach((el: HTMLElement, i: number) => {
        const speed = (i + 1) * 0.8;
        const dx = (e.clientX - cx) / 20 * speed;
        const dy = (e.clientY - cy) / 20 * speed;
        el.style.transform = `translate(${dx * 0.3}px, ${dy * 0.3}px)`;
      });
    };

    window.addEventListener('mousemove', this.mouseMoveHandler, { passive: true });
  }

  // ── Intersection observer for scroll reveals ───────
  private initScrollObserver(): void {
    this.observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const target = entry.target as HTMLElement;
            if (target.closest('.featured-section'))     this.featuredVisible = true;
            if (target.closest('.categories-section'))   this.catVisible = true;
            if (target.closest('.whyus-section'))        this.whyVisible = true;
            if (target.closest('.testimonials-section')) this.testiVisible = true;
            if (target.closest('.stats-section'))        this.statsVisible = true;
          }
        });
      },
      { threshold: 0.05, rootMargin: '0px 0px -60px 0px' }
    );

    const sectionEls = [
      '.featured-section',
      '.categories-section',
      '.whyus-section',
      '.testimonials-section',
      '.stats-section',
    ].map(sel => this.el.nativeElement.querySelector(sel)).filter(Boolean);

    sectionEls.forEach((el: HTMLElement) => this.observer.observe(el));
  }

  // ── Handlers ───────────────────────────────────────
  onOrder(): void { this.router.navigate(['/products']); }
  onAbout(): void { console.log('→ About'); }
  onViewAll(): void { this.router.navigate(['/products']); }
  addToCart(cake: any): void { console.log('Add to cart:', cake.name); }

  onSubscribe(e: Event): void {
    e.preventDefault();
    if (this.emailInput) {
      alert(`Thank you! 🎂 You're now subscribed with ${this.emailInput}`);
      this.emailInput = '';
    }
  }
}