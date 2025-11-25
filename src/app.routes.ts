import { Component } from '@angular/core';
import { FullPost } from './app/components/post/full-post/full-post';
import { Routes } from '@angular/router';
import { PostComponent } from './app/components/post/post-component/post-component';
import { CommentsComponent } from './app/components/comments-component/comments-component';
import { PaginatedPosts } from './app/paginated-posts/paginated-posts';
export const routes: Routes = [
  {
    path: '',
    component: PaginatedPosts,
  },
  {
    path: 'post/:id',
    component: FullPost,
  },
  {
    path: 'post/:postId/comments',
    component: CommentsComponent,
  },
];
