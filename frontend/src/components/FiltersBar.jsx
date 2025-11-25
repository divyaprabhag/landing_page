// frontend/src/components/FiltersBar.jsx

const FiltersBar = ({
  categories,
  selectedCategory,
  onCategoryChange,
  totalCount,
  onSortChange,       // ⬅ added new prop
}) => {
  return (
    <div className="filters-bar">
      <div className="filters-left">
        <h2 className="section-title">Products</h2>
        <span className="results-count">{totalCount} items</span>
      </div>

      <div className="filters-right">
        {/* CATEGORY DROPDOWN */}
        <label className="filter-group">
          <span className="filter-label">Category</span>
          <select
            className="filter-select"
            value={selectedCategory}
            onChange={(e) => onCategoryChange(e.target.value)}
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat === "all" ? "All" : cat}
              </option>
            ))}
          </select>
        </label>

        {/* SORT BY DROPDOWN */}
        <label className="filter-group">
          <span className="filter-label">Sort By</span>
          <select
            className="filter-select"
            onChange={(e) => onSortChange(e.target.value)}
          >
            <option value="default">Default</option>
            <option value="low-high">Price: Low → High</option>
            <option value="high-low">Price: High → Low</option>
          </select>
        </label>
      </div>
    </div>
  );
};

export default FiltersBar;


