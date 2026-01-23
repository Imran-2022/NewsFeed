export interface Post {
  id: string;
  userId: number;
  username: string;
  content: string;
  imageUrl?: string;
  createdAt: string;
}

export type CreatePostRequest = {
  username: string;
  content: string;
  imageUrl?: string;
};
