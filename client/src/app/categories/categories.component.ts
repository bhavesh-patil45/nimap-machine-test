import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService, Category } from '../services/api.service';

@Component({
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="card">
      <h1>Category Master</h1>
      <form (ngSubmit)="save()" *ngIf="showForm">
        <div class="form-group">
          <label>Category Name</label>
          <input [(ngModel)]="form.CategoryName" name="name" required placeholder="Category name" />
        </div>
        <p class="error" *ngIf="errorMessage">{{ errorMessage }}</p>
        <button type="submit" class="btn btn-primary">{{ editingId ? 'Update' : 'Add' }}</button>
        <button type="button" class="btn btn-secondary" (click)="cancel()">Cancel</button>
      </form>
      <button *ngIf="!showForm" class="btn btn-primary" (click)="add()">Add Category</button>

      <table style="margin-top: 1rem;">
        <thead>
          <tr>
            <th>Category Id</th>
            <th>Category Name</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let c of categories">
            <td>{{ c.CategoryId }}</td>
            <td>{{ c.CategoryName }}</td>
            <td>
              <div class="actions">
                <button class="btn btn-secondary" (click)="edit(c)">Edit</button>
                <button class="btn btn-danger" (click)="delete(c.CategoryId)">Delete</button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
      <p *ngIf="categories.length === 0 && !loading">No categories yet. Add one above.</p>
      <p *ngIf="loading">Loading...</p>
    </div>
  `
})
export class CategoriesComponent implements OnInit {
  categories: Category[] = [];
  loading = false;
  showForm = false;
  editingId: number | null = null;
  form = { CategoryName: '' };
  errorMessage = '';

  constructor(private api: ApiService) {}

  ngOnInit() {
    this.load();
  }

  load() {
    this.loading = true;
    this.api.getCategories().subscribe({
      next: (data) => { this.categories = data; this.loading = false; },
      error: () => this.loading = false
    });
  }

  add() {
    this.editingId = null;
    this.form.CategoryName = '';
    this.errorMessage = '';
    this.showForm = true;
  }

  edit(c: Category) {
    this.editingId = c.CategoryId;
    this.form.CategoryName = c.CategoryName;
    this.errorMessage = '';
    this.showForm = true;
  }

  cancel() {
    this.showForm = false;
    this.editingId = null;
  }

  save() {
    this.errorMessage = '';
    if (!this.form.CategoryName.trim()) return;
    if (this.editingId != null) {
      this.api.updateCategory(this.editingId, { CategoryName: this.form.CategoryName.trim() }).subscribe({
        next: () => { this.cancel(); this.load(); },
        error: (e) => { this.errorMessage = e?.error?.error || e?.message || 'Failed to update category. Is the server running on port 3000?'; }
      });
    } else {
      this.api.createCategory({ CategoryName: this.form.CategoryName.trim() }).subscribe({
        next: () => { this.cancel(); this.load(); },
        error: (e) => { this.errorMessage = e?.error?.error || e?.message || 'Failed to add category. Is the server running on port 3000?'; }
      });
    }
  }

  delete(id: number) {
    if (!confirm('Delete this category?')) return;
    this.api.deleteCategory(id).subscribe({
      next: () => this.load(),
      error: (e) => console.error(e)
    });
  }
}
