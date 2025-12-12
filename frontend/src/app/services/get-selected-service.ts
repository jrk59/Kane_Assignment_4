import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Product } from '../model/productItem';

@Injectable({
  providedIn: 'root',
})
export class GetSelectedService {
  http = inject(HttpClient)

  getSelectedProduct() {
    const URL = 'http://localhost:3000/api/selected-product';
    return this.http.get<Product>(URL)
  }
}
