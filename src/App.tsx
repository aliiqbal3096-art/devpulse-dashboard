import { useCallback, useEffect, useState } from "react";

import { fetchPosts } from "./services/postsApi";
import type { Post } from "./types/post";

import Header from "./components/Header";
import PostCard from "./components/PostCard";
import SearchBar from "./components/SearchBar";
import FilterBar from "./components/FilterBar";

import "./App.css";

function App() {
    const [posts, setPosts] = useState<Post[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [searchQuery, setSearchQuery] = useState("");
    const [selectedUser, setSelectedUser] = useState("all");

    // Fetch posts from the public API
    const loadPosts = useCallback(async () => {
        setLoading(true);
        setError("");

        try {
            const data = await fetchPosts();
            setPosts(data);
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Something went wrong."
            );
        } finally {
            setLoading(false);
        }
    }, []);

    // Load posts when the application starts
    useEffect(() => {
    let ignore = false;

    async function loadInitialPosts() {
        try {
            const data = await fetchPosts();

            if (!ignore) {
                setPosts(data);
            }
        } catch (err) {
            if (!ignore) {
                setError(
                    err instanceof Error
                        ? err.message
                        : "Something went wrong."
                );
            }
        } finally {
            if (!ignore) {
                setLoading(false);
            }
        }
    }

    void loadInitialPosts();

    return () => {
        ignore = true;
    };
}, []);
        
    

    // Extract unique author IDs
    const users = Array.from(
        new Set(posts.map((post) => post.userId))
    ).sort((a, b) => a - b);

    // Search and filter posts
    const filteredPosts = posts.filter((post) => {
        const query = searchQuery.toLowerCase().trim();

        const matchesSearch =
            post.title.toLowerCase().includes(query) ||
            post.body.toLowerCase().includes(query);

        const matchesUser =
            selectedUser === "all" ||
            post.userId === Number(selectedUser);

        return matchesSearch && matchesUser;
    });

    return (
        <main className="app-shell">

            <Header
                totalPosts={posts.length}
                loading={loading}
                onRefresh={loadPosts}
            />

            <section className="hero">
                <span className="eyebrow">
                    PUBLIC API EXPLORER
                </span>

                <h1>
                    Discover what the
                    <br />
                    community is sharing.
                </h1>

                <p>
                    Explore posts, search ideas and discover
                    content through a live public API.
                </p>
            </section>

            <section className="controls">
                <SearchBar
                    value={searchQuery}
                    onChange={setSearchQuery}
                />

                <FilterBar
                    selectedUser={selectedUser}
                    users={users}
                    onChange={setSelectedUser}
                />
            </section>

            <section className="results-section">

                <div className="results-heading">
                    <div>
                        <h2>Explore posts</h2>

                        <p>
                            Showing {filteredPosts.length} of{" "}
                            {posts.length} posts
                        </p>
                    </div>
                </div>

                {loading && (
                    <div className="status-message">
                        <span className="spinner" />
                        Fetching posts from the API...
                    </div>
                )}

                {error && !loading && (
                    <div className="error-state" role="alert">
                        <h3>Unable to load posts</h3>

                        <p>{error}</p>

                        <button onClick={() => void loadPosts()}>
                            Try again
                        </button>
                    </div>
                )}

                {!loading &&
                    !error &&
                    filteredPosts.length === 0 && (
                        <div className="empty-state">
                            <h3>No posts found</h3>

                            <p>
                                Try changing your search or author filter.
                            </p>
                        </div>
                    )}

                {!loading &&
                    !error &&
                    filteredPosts.length > 0 && (
                        <div className="post-grid">
                            {filteredPosts.map((post) => (
                                <PostCard
                                    key={post.id}
                                    post={post}
                                />
                            ))}
                        </div>
                    )}

            </section>

            <footer className="app-footer">
                Built with React, TypeScript and JSONPlaceholder.
            </footer>

        </main>
    );
}

export default App;