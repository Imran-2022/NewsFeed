export interface Post {
  id: number;
  userId: number;
  username: string;
  content: string;
  imageUrl?: string;
  createdAt: Date;
}

export type CreatePostRequest = Omit<Post, 'id' | 'createdAt'>;
