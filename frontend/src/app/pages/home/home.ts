import { Component, inject, OnInit, signal } from '@angular/core';
import { HomeService } from '../../services/home-service';
import { Product } from '../../model/productItem';
import { catchError } from 'rxjs';
import { ProductCard } from '../../components/product-card/product-card';

@Component({
  selector: 'app-home',
  imports: [ProductCard],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {
  productService = inject(HomeService);
  productItems = signal<Array<Product>>([]);

  ngOnInit(): void {
      this.productService.getProducts().pipe(
        catchError((err) => {
          console.log(err);
          throw err;
        })
      ).subscribe((products) => {
        this.productItems.set(products);
      })
  }
}
