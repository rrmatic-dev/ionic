import { Component, OnInit } from '@angular/core';
import { Api } from '../services/api';

import { Product, ProductResponse } from 'src/models/product.model';
import { CategoryService } from '../services/category-service';
@Component({
  selector: 'app-tab1',
  templateUrl: './tab1.page.html',
  styleUrls: ['./tab1.page.scss'],
  standalone: false,
})
export class Tab1Page implements OnInit {
  products: Product[] = [];
  loading = true;
  error = false;

  constructor(private api: Api, private categoryService: CategoryService) {}

  ngOnInit() {
    // Subscribe to category changes
    this.categoryService.selectedCategory$.subscribe((category) => {
      this.loadProducts(category);
    });
  }

  loadProducts(category: string) {
    this.loading = true;
    this.error = false;

    const obs = category === 'all'
      ? this.api.getProducts()
      : this.api.getProductsByCategory(category);

    obs.subscribe({
      next: (res: ProductResponse) => {
        this.products = res.products;
        this.loading = false;
      },
      error: () => {
        this.error = true;
        this.loading = false;
      },
    });
  }
}
