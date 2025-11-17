import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ProductResponse } from 'src/models/product.model';
@Injectable({
  providedIn: 'root',
})
export class Api {
  private apiUrl = 'https://dummyjson.com';

  constructor(private http: HttpClient) {}
  getProducts(): Observable<ProductResponse> {
    return this.http.get<ProductResponse>(`${this.apiUrl}/products`);
  }
  getAllCategories(): Observable<string[]> {
    return this.http.get<string[]>(`${this.apiUrl}/products/category-list`);
  }
  getProductsByCategory(category: string): Observable<ProductResponse> {
    return this.http.get<ProductResponse>(
      `${this.apiUrl}/products/category/${category}`
    );
  }
}
