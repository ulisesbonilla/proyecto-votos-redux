import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PostForm } from '../post-form/post-form';
import { PostItem } from '../post-item/post-item';

@Component({
  selector: 'app-post-list',
  standalone: true,
  imports: [CommonModule, PostForm, PostItem],
  templateUrl: './post-list.html',
  styleUrl: './post-list.css'
})
export class PostList {

posts:any[] = [];

agregarPost(post:any){

this.posts.push(post);

}

}