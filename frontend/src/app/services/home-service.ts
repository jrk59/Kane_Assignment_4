import { inject, Injectable } from '@angular/core';
import { Product } from '../model/productItem';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class HomeService {
  http = inject(HttpClient)

  getProducts() {
    const URL = 'http://localhost:3000/api/products';
    return this.http.get<Array<Product>>(URL)
  }
}
