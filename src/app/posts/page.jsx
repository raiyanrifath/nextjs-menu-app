export const instant = false;

import React from 'react';
import Post from '../components/Post';

const PostPage = async () => {
    const res = await fetch('https://jsonplaceholder.typicode.com/posts');
    const posts = await res.json();
    return (
        <div>
            <h2 className='text-2xl font-bold mb-4'>Posts:{posts.length}</h2>
            <div>
                {posts.map(post => <Post key={post.id} title={post.title} body={post.body} userId={post.userId} post={post}/>)}
            </div>
        </div>
    );
};

export default PostPage;