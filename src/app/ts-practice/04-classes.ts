export class Article {
  constructor(
    // These declare and initialize class fields automatically.
    public readonly id: number,
    public title: string,
    private content: string
  ) {}

  get summary(): string {
    // You don’t call it like a function
    return this.content.slice(0, 20) + "...";
  }

  updateContent(newContent: string) {
    this.content = newContent;
  }
}

class ArticleStore {
  private items = new Map<number, Article>();

  add(article: Article) {
    // Accepts only Article instances
    // Uses article.id as key
    // Enforces consistency

    this.items.set(article.id, article);
  }

  findById(id: number): Article | undefined {
    // Map.get() can return undefined
    // That’s why the return type is Article | undefined
    return this.items.get(id);
  }
}

export function runClassesDemo(): void {
  const a = new Article(1, "Angular", "TypeScript classes are powerful...");
  const store = new ArticleStore();
  store.add(a);

  const found = store.findById(1);
  console.log(found?.title, found?.summary);

  // Try to access a.content here (should error because private)
}