# NewsFeed Learning Progress

## App Goal
A simple NewsFeed app where you can create a post and see it in a feed.

- Post form fields
  - `userId` (number)
  - `username` (string)
  - `content` (string)
  - `imageUrl` (string, optional) *(we can later extend to real upload)*
- Feed
  - Shows newest-first posts
  - Shows text and optional image

---

## Proposed Folder Structure (target)
This project is using **standalone components** (see `src/app/app.ts`). The structure below keeps things scalable and matches the steps.

```
src/app/
  core/
    services/
      http-error.service.ts
      logger.service.ts
    interceptors/
    guards/

  shared/
    ui/
      button/
      input/
    pipes/
    directives/
    validators/

  features/
    posts/
      models/
        post.model.ts
      services/
        posts-store.service.ts
        posts-api.service.ts
      components/
        post-form/
        post-card/
        post-list/
      pages/
        feed-page/
      posts.routes.ts

  app.routes.ts
  app.ts
  app.config.ts
```

- `core/`
  - Singleton app-wide services (logging, http helpers, interceptors)
- `shared/`
  - Reusable UI and utilities (components/pipes/directives/validators)
- `features/posts/`
  - Everything related to posts (models + services + components + routes)

---

## Progress Checklist (Steps 1–13)

### 1_Introduction_&_Setup
- [ ] Confirm Angular app runs (`ng serve`) and loads without errors
- [ ] Quick tour: `main.ts`, `app.ts`, `app.routes.ts`, `app.config.ts`
- [ ] Decide: mock-only first, then HTTP later (recommended)

**Done when:** app runs and you can see the home page.

### 2_TypeScript_Essentials
- [ ] Keep TS practice code in `src/app/ts-practice/`
- [ ] Verify `runAllTsPractice()` logs in browser console

**Done when:** console shows practice logs when app starts.

---

### 3_Components (START HERE)
**Goal:** Build the UI pieces for the feed page using standalone components.

- [ ] Create `features/posts/pages/feed-page` (container page)
- [ ] Create `features/posts/components/post-form`
- [ ] Create `features/posts/components/post-list`
- [ ] Create `features/posts/components/post-card`
- [ ] Render `FeedPage` from the router
- [ ] Pass data with `@Input()` and raise events with `@Output()`

**Done when:** you can type a post in the form and see it appear in the list (in-memory only).

### 4_Services and Routing Basics
**Goal:** Introduce a service as the single source of truth + basic routing.

- [ ] Create `PostsStoreService` that holds posts in memory
- [ ] Inject it into `FeedPage`
- [ ] Add a route: `/feed` -> `FeedPage`

**Done when:** refresh keeps the UI working (data may reset, that’s OK for now), and navigation to `/feed` works.

### 5_Forms_Module_and_CLI_Basic
**Goal:** Learn Angular form basics + Angular CLI generation patterns.

- [ ] Generate one component using CLI (so you practice it)
- [ ] Ensure you understand standalone imports (CommonModule / FormsModule)

**Done when:** you can generate + wire a component without manual fixes.

### 6_Styling_Applications
**Goal:** Basic layout and clean UI.

- [ ] Add layout to `FeedPage` (form on top, feed below)
- [ ] Add basic spacing/typography in `styles.scss` or feature scss
- [ ] Create reusable shared styles if needed

**Done when:** UI is readable and consistent.

### 7_Template_Driven_Forms
**Goal:** Implement `PostForm` using template-driven forms.

- [ ] Use `[(ngModel)]` and validation
- [ ] Required: `userId`, `username`, `content`
- [ ] Optional: `imageUrl`

**Done when:** submit is blocked when invalid; error messages show.

### 8_Reactive_Forms
**Goal:** Rebuild `PostForm` using reactive forms (preferred for larger apps).

- [ ] Create `FormGroup` with validators
- [ ] Show validation errors
- [ ] Reset form after submit

**Done when:** reactive version works and replaces template-driven.

### 9_RxJS_Fundamentals
**Goal:** Represent posts as an observable stream.

- [ ] In service: expose `posts$` as `Observable<Post[]>`
- [ ] Use `Subject/BehaviorSubject` to push updates
- [ ] In UI: use `async` pipe

**Done when:** feed updates through `posts$` (no manual subscription in component needed).

### 10_Signals_Fundamentals
**Goal:** Replace RxJS store with Signals (Angular modern state style).

- [ ] In service: `posts = signal<Post[]>([])`
- [ ] Add computed values: `postCount = computed(...)`
- [ ] Update UI using signal reads

**Done when:** UI updates from signals without RxJS.

### 11_Routing_and_Navigation
**Goal:** Add routes and navigation UI.

- [ ] Add `/feed` and `/about` (simple page)
- [ ] Add a top nav (shared component)
- [ ] Add route parameters (optional): `/users/:userId`

**Done when:** navigation works and the structure feels like a real app.

### 12_Services_and_Dependency_Injection
**Goal:** Clean service boundaries and DI patterns.

- [ ] Split service into:
  - `PostsStoreService` (state)
  - `PostsApiService` (HTTP later)
- [ ] Use DI in components correctly
- [ ] Decide provider scope (root vs feature)

**Done when:** architecture is clean and testable.

### 13_HTTP_Client
**Goal:** Load/save posts via HTTP (mock API or real API).

- [ ] Add `provideHttpClient()` if not present
- [ ] Implement `GET /posts` and `POST /posts`
- [ ] Handle loading + error states

**Done when:** posts come from HTTP and new posts persist.

---

## Next Action (Step 3)
When you’re ready, tell me: **“Start Step 3”**.

Then we’ll create these first:
- `features/posts/models/post.model.ts`
- `features/posts/pages/feed-page/feed-page.component.ts`
- `features/posts/components/post-form/post-form.component.ts`
- `features/posts/components/post-list/post-list.component.ts`
- `features/posts/components/post-card/post-card.component.ts`

And wire `/feed` route in `app.routes.ts`.
