import { Component, EventEmitter, Output, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';

import { CreatePostRequest } from '../../models/post.model';

@Component({
  selector: 'app-post-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  styleUrl: './post-form.component.scss',
  template: `
    <form class="form" (ngSubmit)="submit()" #f="ngForm">
      <div class="form-row">
        <div class="field">
          <label class="label" for="userId">User Id</label>
          <input
            id="userId"
            class="control"
            type="number"
            name="userId"
            required
            min="1"
            [(ngModel)]="model.userId"
            #userIdCtrl="ngModel"
          />
          <div class="hint">Use a number like 1, 2, 3...</div>
          <div class="error" *ngIf="userIdCtrl.invalid && (userIdCtrl.dirty || userIdCtrl.touched)">
            <span *ngIf="userIdCtrl.errors?.['required']">User Id is required.</span>
            <span *ngIf="userIdCtrl.errors?.['min']">User Id must be at least 1.</span>
          </div>
        </div>

        <div class="field">
          <label class="label" for="username">Username</label>
          <input
            id="username"
            class="control"
            type="text"
            name="username"
            required
            placeholder="e.g. imran"
            [(ngModel)]="model.username"
            #usernameCtrl="ngModel"
          />
          <div class="error" *ngIf="usernameCtrl.invalid && (usernameCtrl.dirty || usernameCtrl.touched)">
            <span *ngIf="usernameCtrl.errors?.['required']">Username is required.</span>
          </div>
        </div>
      </div>

      <div class="field">
        <label class="label" for="content">Content</label>
        <textarea
          id="content"
          class="control"
          name="content"
          required
          rows="4"
          placeholder="What's happening?"
          [(ngModel)]="model.content"
          #contentCtrl="ngModel"
        ></textarea>
        <div class="error" *ngIf="contentCtrl.invalid && (contentCtrl.dirty || contentCtrl.touched)">
          <span *ngIf="contentCtrl.errors?.['required']">Content is required.</span>
        </div>
      </div>

      <div class="field">
        <label class="label" for="imageUrl">Image URL (optional)</label>
        <input
          id="imageUrl"
          class="control"
          type="text"
          name="imageUrl"
          placeholder="https://..."
          [(ngModel)]="model.imageUrl"
        />
      </div>

      <div class="actions">
        <button class="btn btn-primary" type="submit" [disabled]="f.invalid">
          Post
        </button>
      </div>
    </form>
  `,
})
export class PostFormComponent {
  @Output() postCreated = new EventEmitter<CreatePostRequest>();

  @ViewChild('f') form!: NgForm;

  model: CreatePostRequest = {
    userId: 0,
    username: '',
    content: '',
    imageUrl: '',
  };

  submit(): void {
    const payload: CreatePostRequest = {
      userId: this.model.userId,
      username: this.model.username.trim(),
      content: this.model.content.trim(),
      imageUrl: this.model.imageUrl?.trim() || undefined,
    };

    this.postCreated.emit(payload);

    this.form.resetForm();
  }
}
