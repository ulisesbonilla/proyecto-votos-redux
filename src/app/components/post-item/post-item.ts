import { Component, Input } from '@angular/core';

@Component({
selector: 'app-post-item',
templateUrl: './post-item.html'
})
export class PostItem {

@Input() post:any;

votarPositivo(){

this.post.votos++;

}

votarNegativo(){

this.post.votos--;

}

}