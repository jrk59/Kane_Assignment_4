import { Component, inject, OnInit, signal } from '@angular/core';
import { GetSelectedService } from '../../services/get-selected-service';
import { CheckoutCard } from '../../components/checkout-card/checkout-card';
import { Product } from '../../model/productItem';
import { catchError } from 'rxjs';
import { CommonModule } from '@angular/common';



@Component({
  selector: 'app-checkout',
  imports: [CheckoutCard, CommonModule],
  templateUrl: './checkout.html',
  styleUrl: './checkout.css',
})
export class Checkout implements OnInit{
  ordered = false;
  notOrdered = true;
  handleOrdered() {
    this.ordered = true;
    this.notOrdered = false;
  }

  getService = inject(GetSelectedService);
  selectedProduct = signal<Product | null>(null);

  ngOnInit(): void {
      this.getService.getSelectedProduct().pipe(
        catchError((err) => {
          console.log(err);
          throw err;
        })
      ).subscribe((product) => {
        this.selectedProduct.set(product);
      })
  }
}
