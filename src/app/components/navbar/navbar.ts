import {
  Component,
  OnInit,
  OnDestroy,
  HostListener
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar implements OnInit, OnDestroy {

  mobileMenuOpen = false;
  scrolled       = false;
  hidden         = false;
  private lastScrollY = 0;

  constructor(private router: Router) {}

  ngOnInit(): void {
    if (typeof window !== 'undefined') {
      this.lastScrollY = window.scrollY;
    }
  }
  ngOnDestroy(): void {}

  @HostListener('window:scroll')
  onScroll() {
    if (typeof window === 'undefined') return;
    
    const currentScrollY = window.scrollY;
    
    // scrolled class for styling (shadow, etc)
    this.scrolled = currentScrollY > 20;

    // Show/hide based on scroll direction
    if (currentScrollY > this.lastScrollY && currentScrollY > 120) {
      this.hidden = true; // Scrolling down -> hide navbar
    } else {
      this.hidden = false; // Scrolling up -> show navbar
    }
    
    this.lastScrollY = currentScrollY;

    if (this.mobileMenuOpen && currentScrollY > 80) {
      this.mobileMenuOpen = false;
    }
  }

  cart()        { this.router.navigate(['/cart']); }
  order()       { this.router.navigate(['/products']); }
  toggleMenu()  { this.mobileMenuOpen = !this.mobileMenuOpen; }
  closeMenu()   { this.mobileMenuOpen = false; }
}