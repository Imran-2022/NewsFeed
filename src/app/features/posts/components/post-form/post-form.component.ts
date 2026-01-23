import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators, FormGroup } from '@angular/forms';

import { CreatePostRequest } from '../../models/post.model';
import { LoggerService } from '../../../../core/services/logger.service';

@Component({
  selector: 'app-post-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  styleUrl: './post-form.component.scss',
  template: `
    <form class="form" [formGroup]="form" (ngSubmit)="submit()">
      <div class="form-row">
        <div class="field">
          <label class="label" for="userId">User Id</label>
          <input
            id="userId"
            class="control"
            type="number"
            formControlName="userId"
          />
          <div class="hint">Use a number like 1, 2, 3...</div>
          <div class="error" *ngIf="userId.invalid && (userId.dirty || userId.touched)">
            <span *ngIf="userId.errors?.['required']">User Id is required.</span>
            <span *ngIf="userId.errors?.['min']">User Id must be at least 1.</span>
          </div>
        </div>

        <div class="field">
          <label class="label" for="username">Username</label>
          <input
            id="username"
            class="control"
            type="text"
            formControlName="username"
            placeholder="e.g. imran"
          />
          <div class="error" *ngIf="username.invalid && (username.dirty || username.touched)">
            <span *ngIf="username.errors?.['required']">Username is required.</span>
          </div>
        </div>
      </div>

      <div class="field">
        <label class="label" for="content">Content</label>
        <textarea
          id="content"
          class="control"
          formControlName="content"
          rows="4"
          placeholder="What's happening?"
        ></textarea>
        <div class="error" *ngIf="content.invalid && (content.dirty || content.touched)">
          <span *ngIf="content.errors?.['required']">Content is required.</span>
        </div>
      </div>

      <div class="field">
        <label class="label" for="imageUrl">Image URL (optional)</label>
        <input
          id="imageUrl"
          class="control"
          type="text"
          formControlName="imageUrl"
          placeholder="https://..."
        />
      </div>

      <div class="actions">
        <button class="btn btn-primary" type="submit" [disabled]="form.invalid">
          Post
        </button>
      </div>
    </form>
  `,
})
export class PostFormComponent {
  @Output() postCreated = new EventEmitter<CreatePostRequest>();

  form!: FormGroup;

  constructor(
    private readonly fb: FormBuilder,
    private readonly logger: LoggerService
  ) {
    this.form = this.fb.group({
      userId: [0, [Validators.required, Validators.min(1)]],
      username: ['', Validators.required],
      content: ['', Validators.required],
      imageUrl: [''],
    });
    this.logger.info('PostFormComponent initialized', { instanceId: this.logger.getInstanceId() });
  }

  get userId() { return this.form.controls['userId']; }
  get username() { return this.form.controls['username']; }
  get content() { return this.form.controls['content']; }
  get imageUrl() { return this.form.controls['imageUrl']; }

  submit(): void {
    if (this.form.invalid) {
      this.logger.warn('Submit attempted but form is invalid', { formValue: this.form.value });
      return;
    }

    const payload: CreatePostRequest = {
      userId: this.form.value.userId!,
      username: this.form.value.username!.trim(),
      content: this.form.value.content!.trim(),
      imageUrl: this.form.value.imageUrl?.trim() || undefined,
    };

    this.logger.info('Post submitted', payload);
    this.postCreated.emit(payload);
    this.form.reset();
  }
}
