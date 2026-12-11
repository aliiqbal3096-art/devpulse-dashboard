type FilterBarProps = {
    selectedUser: string;
    users: number[];
    onChange: (userId: string) => void;
};

function FilterBar({
    selectedUser,
    users,
    onChange
}: FilterBarProps) {
    return (
        <div className="filter-box">
            <label htmlFor="author-filter">
                Filter author
            </label>

            <select
                id="author-filter"
                value={selectedUser}
                onChange={(event) => onChange(event.target.value)}
            >
                <option value="all">All authors</option>

                {users.map((userId) => (
                    <option key={userId} value={String(userId)}>
                        Author {userId}
                    </option>
                ))}
            </select>
        </div>
    );
}

export default FilterBar;