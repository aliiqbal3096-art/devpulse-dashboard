import type { Post } from "../types/post";

const API_URL = "https://jsonplaceholder.typicode.com/posts";

export async function fetchPosts(): Promise<Post[]> {
    const response = await fetch(API_URL);

    if (!response.ok) {
        throw new Error(
            `API request failed: ${response.status}`
        );
    }

    const data: Post[] = await response.json();

    return data;
}