import { Component, EventEmitter, inject, input, Output } from '@angular/core';
import { Product } from '../../model/productItem';
import { SubmitOrderService } from '../../services/submit-order-service';

@Component({
  selector: 'app-checkout-card',
  imports: [],
  templateUrl: './checkout-card.html',
  styleUrl: './checkout-card.css',
})
export class CheckoutCard {
  @Output() ordered = new EventEmitter<void>();
  productData = input.required<Product>();
  orderService = inject(SubmitOrderService)

  order() {
    this.orderService.orderProduct(this.productData()).subscribe({
      next: (response) => {
        console.log("POST succeeded", response);
        this.ordered.emit();
        console.log("emitted")
      },
      error: (err) => {
        console.error("POST failed:", err);
      }
    });
  }
}
