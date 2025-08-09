import { Post } from "../models/post";

export const posts: Post [] = []

export function createPost(post: Omit<Post, "PostId">):number {
const createPost: Post = {
    ...post,
     postId: posts.length === 0? 0:posts[posts.length -1].postId +1

};

    posts.push(post);
return createPost.postId;
}

export function listPosts(userId?: number): Post[] {
   if(!userId) return posts 
    return posts.filter(post => post.postedBy === userId) 
}

export
 function getPost(postId: number): Post | null {
    const existingPost = posts.find(post => post.postId === postId)
    return existingPost? existingPost: null;
 }

 export function updatePost(postId: number, post: Post): number | null{
 const existingPostIndex = posts.findIndex(post => post.postId === postId)
 if (existingPost == -1) returns null;
 posts[existingPostIndex] = post;
 return postId
}
export function deletePost(postId: number): number | null{
    const existingPostIndex = posts.findIndex(post => post.postId === postId)
    if (existingPost == -1) returns null;
    delete posts[existingPostIndex]
    return postId;
   }