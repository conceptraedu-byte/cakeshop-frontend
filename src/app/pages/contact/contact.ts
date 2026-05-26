import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Navbar } from '../../components/navbar/navbar';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule, Navbar],
  templateUrl: './contact.html',
  styleUrl: './contact.css'
})
export class Contact implements OnInit {
  // Form State
  name = '';
  email = '';
  phone = '';
  queryType = 'Cake Order';
  message = '';
  isSubmitted = false;

  constructor(private router: Router) {}

  ngOnInit(): void {
    window.scrollTo(0, 0);
  }

  onSubmit(event: Event): void {
    event.preventDefault();
    if (this.name && this.email && this.message) {
      this.isSubmitted = true;
      setTimeout(() => {
        alert(`Thank you, ${this.name}! 🎂 Your query regarding "${this.queryType}" has been received. Our team will contact you shortly.`);
        this.resetForm();
      }, 500);
    }
  }

  resetForm(): void {
    this.name = '';
    this.email = '';
    this.phone = '';
    this.queryType = 'Cake Order';
    this.message = '';
    this.isSubmitted = false;
  }
}
