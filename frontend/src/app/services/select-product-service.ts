import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Product } from '../model/productItem';

@Injectable({
  providedIn: 'root',
})
export class SelectProductService {
  http = inject(HttpClient)

  selectProduct(data: Product) {
    const URL = 'http://localhost:3000/api/select-product';
    return this.http.post(URL,data)
  }
}
