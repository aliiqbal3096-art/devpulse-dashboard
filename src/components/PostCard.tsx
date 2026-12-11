import type { Post } from "../types/post";

type PostCardProps = {
    post: Post;
};

function PostCard({ post }: PostCardProps) {
    return (
        <article className="post-card">
            <div className="post-meta">
                <span className="author-badge">
                    Author {post.userId}
                </span>

                <span>POST #{post.id}</span>
            </div>

            <h2>{post.title}</h2>

            <p>{post.body}</p>

            <div className="post-footer">
                <span>JSONPlaceholder</span>
                <span>Sample post</span>
            </div>
        </article>
    );
}

export default PostCard;