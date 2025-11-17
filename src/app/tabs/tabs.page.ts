import { Component, OnInit } from '@angular/core';
import { Api } from '../services/api';
import { CategoryService } from '../services/category-service';

@Component({
  selector: 'app-tabs',
  templateUrl: './tabs.page.html',
  styleUrls: ['./tabs.page.scss'],
  standalone: false,
})
export class TabsPage {
  categories: string[] = [];
  selectedCategory = 'all';

  constructor(private api: Api, private categoryService: CategoryService) {}

  ngOnInit() {
    this.api.getAllCategories().subscribe((cats) => {
      this.categories = cats;
    });

    this.categoryService.selectedCategory$.subscribe((cat: string) => {
      this.selectedCategory = cat;
    });
  }

  onCategoryChange(event: CustomEvent) {
    const category = event.detail.value;
     this.categoryService.setCategory(category);
  }
}
