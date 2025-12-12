import { Component, inject, input } from '@angular/core';
import { Product } from '../../model/productItem';
import { SelectProductService } from '../../services/select-product-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-product-card',
  imports: [],
  templateUrl: './product-card.html',
  styleUrl: './product-card.css',
})
export class ProductCard {
  constructor(
    private router: Router
  ) {}

  productData = input.required<Product>();
  selectService = inject(SelectProductService)
  
  buy() {
    this.selectService.selectProduct(this.productData()).subscribe({
      next: (response) => {
        console.log("POST succeeded", response);
        this.router.navigate(['/checkout']);
      },
      error: (err) => {
        console.error("POST failed:", err);
      }
    });
  }
}
