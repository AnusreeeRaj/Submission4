import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
  // You can define properties for your homepage here
  welcomeMessage: string = 'Welcome to ShopNest!';
  featuredProducts = [
    { name: 'Product 1', price: 499, image: 'https://via.placeholder.com/150', description: 'This is a great product ensuring high quality and value.' },
    { name: 'Product 2', price: 999, image: 'https://via.placeholder.com/150', description: 'Usage of premium materials makes this product outstanding.' },
    { name: 'Product 3', price: 299, image: 'https://via.placeholder.com/150', description: 'Affordable yet durable, perfect for everyday use.' }
  ];
}
