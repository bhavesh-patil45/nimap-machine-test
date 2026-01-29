import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService, Product, Category, ProductsResponse } from '../services/api.service';

@Component({
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="card">
      <h1>Product Master</h1>

      <form (ngSubmit)="save()" *ngIf="showForm">
        <div class="form-group">
          <label>Product Name</label>
          <input [(ngModel)]="form.ProductName" name="productName" required placeholder="Product name" />
        </div>
        <div class="form-group">
          <label>Category</label>
          <select [(ngModel)]="form.CategoryId" name="categoryId">
            <option [ngValue]="null">-- No category --</option>
            <option *ngFor="let c of categories" [ngValue]="c.CategoryId">{{ c.CategoryName }}</option>
          </select>
        </div>
        <button type="submit" class="btn btn-primary">{{ editingId ? 'Update' : 'Add' }}</button>
        <button type="button" class="btn btn-secondary" (click)="cancel()">Cancel</button>
      </form>
      <button *ngIf="!showForm" class="btn btn-primary" (click)="add()">Add Product</button>

      <div class="form-group" style="margin-top: 1rem;">
        <label>Page size</label>
        <select [ngModel]="pageSize" (ngModelChange)="onPageSizeChange($event)" name="pageSize">
          <option [ngValue]="5">5</option>
          <option [ngValue]="10">10</option>
          <option [ngValue]="20">20</option>
          <option [ngValue]="50">50</option>
        </select>
      </div>

      <table style="margin-top: 1rem;">
        <thead>
          <tr>
            <th>Product Id</th>
            <th>Product Name</th>
            <th>Category Name</th>
            <th>Category Id</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let p of products">
            <td>{{ p.ProductId }}</td>
            <td>{{ p.ProductName }}</td>
            <td>{{ p.CategoryName ?? '-' }}</td>
            <td>{{ p.CategoryId ?? '-' }}</td>
            <td>
              <div class="actions">
                <button class="btn btn-secondary" (click)="edit(p)">Edit</button>
                <button class="btn btn-danger" (click)="delete(p.ProductId)">Delete</button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
      <p *ngIf="products.length === 0 && !loading">No products on this page.</p>
      <p *ngIf="loading">Loading...</p>

      <div class="pagination" *ngIf="pagination">
        <button (click)="goToPage(1)" [disabled]="pagination.page <= 1">First</button>
        <button (click)="goToPage(pagination.page - 1)" [disabled]="pagination.page <= 1">Previous</button>
        <span>Page {{ pagination.page }} of {{ pagination.totalPages }} ({{ pagination.total }} total)</span>
        <button (click)="goToPage(pagination.page + 1)" [disabled]="pagination.page >= pagination.totalPages">Next</button>
        <button (click)="goToPage(pagination.totalPages)" [disabled]="pagination.page >= pagination.totalPages">Last</button>
      </div>
    </div>
  `
})
export class ProductsComponent implements OnInit {
  products: Product[] = [];
  categories: Category[] = [];
  loading = false;
  showForm = false;
  editingId: number | null = null;
  form = { ProductName: '', CategoryId: null as number | null };
  page = 1;
  pageSize = 10;
  pagination: { page: number; pageSize: number; total: number; totalPages: number } | null = null;

  constructor(private api: ApiService) {}

  ngOnInit() {
    this.api.getCategories().subscribe((data) => (this.categories = data));
    this.load();
  }

  load() {
    this.loading = true;
    this.api.getProducts(this.page, this.pageSize).subscribe({
      next: (res: ProductsResponse) => {
        this.products = res.data;
        this.pagination = res.pagination;
        this.loading = false;
      },
      error: () => this.loading = false
    });
  }

  onPageSizeChange(size: number) {
    this.pageSize = size;
    this.page = 1;
    this.load();
  }

  goToPage(p: number) {
    this.page = p;
    this.load();
  }

  add() {
    this.editingId = null;
    this.form = { ProductName: '', CategoryId: null };
    this.showForm = true;
  }

  edit(p: Product) {
    this.editingId = p.ProductId;
    this.form = { ProductName: p.ProductName, CategoryId: p.CategoryId };
    this.showForm = true;
  }

  cancel() {
    this.showForm = false;
    this.editingId = null;
  }

  save() {
    if (!this.form.ProductName.trim()) return;
    if (this.editingId != null) {
      this.api.updateProduct(this.editingId, { ProductName: this.form.ProductName.trim(), CategoryId: this.form.CategoryId }).subscribe({
        next: () => { this.cancel(); this.load(); },
        error: (e) => console.error(e)
      });
    } else {
      this.api.createProduct({ ProductName: this.form.ProductName.trim(), CategoryId: this.form.CategoryId }).subscribe({
        next: () => { this.cancel(); this.load(); },
        error: (e) => console.error(e)
      });
    }
  }

  delete(id: number) {
    if (!confirm('Delete this product?')) return;
    this.api.deleteProduct(id).subscribe({
      next: () => this.load(),
      error: (e) => console.error(e)
    });
  }
}
