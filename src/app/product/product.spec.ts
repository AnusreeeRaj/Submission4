import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Apiservice } from '../apiservice';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './product.html',
  styleUrl: './product.css'
})
export class Products implements OnInit {

  products: any[] = [];

  constructor(private api: Apiservice) {}

  ngOnInit(): void {
    this.api.getProduct().subscribe(data => {
      this.products = data;
    });
  }
}
