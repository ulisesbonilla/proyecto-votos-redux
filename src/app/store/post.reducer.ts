export interface Post {

titulo:string;
autor:string;
votos:number;

}

export interface AppState {

posts: Post[];

}

export const initialState: AppState = {

posts: []

};

export function postReducer(state = initialState, action: any){

switch(action.type){

case 'ADD_POST':

return {
...state,
posts: [...state.posts, action.payload]
};

case 'DELETE_POST':

return {
...state,
posts: state.posts.filter((p,i)=> i !== action.index)
};

case 'UPVOTE':

state.posts[action.index].votos++;
return {...state};

case 'DOWNVOTE':

state.posts[action.index].votos--;
return {...state};

default:

return state;

}

}