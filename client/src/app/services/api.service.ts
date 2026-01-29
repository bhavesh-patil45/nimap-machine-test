import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

const API = '/api';

export interface Category {
  CategoryId: number;
  CategoryName: string;
}

export interface Product {
  ProductId: number;
  ProductName: string;
  CategoryId: number | null;
  CategoryName: string | null;
}

export interface ProductsResponse {
  data: Product[];
  pagination: { page: number; pageSize: number; total: number; totalPages: number };
}

@Injectable({ providedIn: 'root' })
export class ApiService {
  constructor(private http: HttpClient) {}

  getCategories(): Observable<Category[]> {
    return this.http.get<Category[]>(`${API}/categories`);
  }
  getCategory(id: number): Observable<Category> {
    return this.http.get<Category>(`${API}/categories/${id}`);
  }
  createCategory(body: { CategoryName: string }): Observable<Category> {
    return this.http.post<Category>(`${API}/categories`, body);
  }
  updateCategory(id: number, body: { CategoryName: string }): Observable<Category> {
    return this.http.put<Category>(`${API}/categories/${id}`, body);
  }
  deleteCategory(id: number): Observable<unknown> {
    return this.http.delete(`${API}/categories/${id}`);
  }

  getProducts(page: number = 1, pageSize: number = 10): Observable<ProductsResponse> {
    const params = new HttpParams().set('page', String(page)).set('pageSize', String(pageSize));
    return this.http.get<ProductsResponse>(`${API}/products`, { params });
  }
  getProduct(id: number): Observable<Product> {
    return this.http.get<Product>(`${API}/products/${id}`);
  }
  createProduct(body: { ProductName: string; CategoryId?: number | null }): Observable<Product> {
    return this.http.post<Product>(`${API}/products`, body);
  }
  updateProduct(id: number, body: { ProductName: string; CategoryId?: number | null }): Observable<Product> {
    return this.http.put<Product>(`${API}/products/${id}`, body);
  }
  deleteProduct(id: number): Observable<unknown> {
    return this.http.delete(`${API}/products/${id}`);
  }
}
