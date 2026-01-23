import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators, FormGroup } from '@angular/forms';

import { CreatePostRequest } from '../../models/post.model';
import { LoggerService } from '../../../../core/services/logger.service';
import { PostsStoreService } from '../../services/posts-store.service';

@Component({
  selector: 'app-post-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  styleUrl: './post-form.component.scss',
  template: `
    <form class="form" [formGroup]="form">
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
          <span *ngIf="username.errors?.['duplicate']">A post with this username and content already exists.</span>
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
          <span *ngIf="content.errors?.['duplicate']">A post with this username and content already exists.</span>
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
        <small>Form valid: {{ form.valid }}</small>
        <pre>Form value: {{ form.value | json }}</pre>
        <button class="btn btn-primary" type="button" [disabled]="form.invalid" (click)="submit()">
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
    private readonly logger: LoggerService,
    private readonly postsStore: PostsStoreService
  ) {
    this.form = this.fb.group({
      username: ['', Validators.required],
      content: ['', Validators.required],
      imageUrl: [''],
    });
    this.logger.info('PostFormComponent initialized', { instanceId: this.logger.getInstanceId() });
  }

  get username() { return this.form.controls['username']; }
  get content() { return this.form.controls['content']; }
  get imageUrl() { return this.form.controls['imageUrl']; }

  duplicateValidator() {
    return (control: { value: string }) => {
      if (!control.value) return null;
      const existing = this.postsStore.getAll()().find(
        p => p.username === this.form.value.username && p.content === this.form.value.content
      );
      return existing ? { duplicate: true } : null;
    };
  }

  submit(): void {
    if (this.form.invalid) {
      this.logger.warn('Submit attempted but form is invalid', { formValue: this.form.value });
      return;
    }

    const payload: CreatePostRequest = {
      username: this.form.value.username!.trim(),
      content: this.form.value.content!.trim(),
      imageUrl: this.form.value.imageUrl?.trim() || undefined,
    };

    this.logger.info('Post submitted', payload);
    this.postCreated.emit(payload);
    this.form.reset();
  }
}
