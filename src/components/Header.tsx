type HeaderProps = {
    totalPosts: number;
    loading: boolean;
    onRefresh: () => void;
};

function Header({
    totalPosts,
    loading,
    onRefresh
}: HeaderProps) {
    return (
        <header className="topbar">
            <a className="brand" href="/">
                <span className="brand-mark">D</span>
                <span>DevPulse</span>
            </a>

            <div className="topbar-actions">
                <span className="post-total">
                    {totalPosts} posts available
                </span>

                <button
                    className="refresh-button"
                    onClick={onRefresh}
                    disabled={loading}
                >
                    {loading ? "Loading..." : "↻ Refresh"}
                </button>
            </div>
        </header>
    );
}

export default Header;