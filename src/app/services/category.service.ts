import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Category {
  id: number;
  name: string;
  category: string;
}

@Injectable({ providedIn: 'root' })
export class CategoryService {
  private localUrl = 'assets/data/products.json';

  constructor(private http: HttpClient) {}

  getCategories(): Observable<Category[]> {
    return this.http.get<Category[]>(this.localUrl);
  }
}
