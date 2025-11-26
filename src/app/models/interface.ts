export interface Comment {
  postId: number;
  id: number;
  name: string;
  email: string;
  body: string;
}

export interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
  username?: string;
}
export interface user {
  id: number;
  name: string;
  username: string;
  email: string;
  phone: number;
}
