import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Product } from '../model/productItem';

@Injectable({
  providedIn: 'root',
})
export class SubmitOrderService {
  http = inject(HttpClient)

  orderProduct(data: Product) {
    const URL = 'http://localhost:3000/api/submit-order';
    return this.http.post(URL,data)
  }
}
