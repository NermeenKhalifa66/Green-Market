import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { HttpClientModule, HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, RouterModule, HttpClientModule],
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.scss']
})
export class ProductsComponent {
  products: any[] = [];
  categories: string[] = [];
  selectedCategory: string = 'All';

  constructor(private http: HttpClient, private router: Router) {
    this.http.get<any[]>('assets/data/products.json').subscribe(data => {
      this.products = data;

      // استخراج الفئات الفريدة
      this.categories = ['All', ...new Set(data.map(p => p.category))];
    });
  }

  getFilteredProducts() {
    if (this.selectedCategory === 'All') {
      return this.products;
    } else {
      return this.products.filter(p => p.category === this.selectedCategory);
    }
  }

  addToCart(product: any): void {
    let cart = JSON.parse(localStorage.getItem('cart') || '[]');
    cart.push(product);
    localStorage.setItem('cart', JSON.stringify(cart));
    this.router.navigate(['/cart']);
  }
}
