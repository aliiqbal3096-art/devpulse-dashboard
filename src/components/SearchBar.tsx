type SearchBarProps = {
    value: string;
    onChange: (value: string) => void;
};

function SearchBar({ value, onChange }: SearchBarProps) {
    return (
        <div className="search-box">
            <span aria-hidden="true">⌕</span>

            <input
                type="search"
                value={value}
                onChange={(event) => onChange(event.target.value)}
                placeholder="Search post titles and descriptions..."
                aria-label="Search posts"
            />
        </div>
    );
}

export default SearchBar;