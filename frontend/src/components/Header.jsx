// frontend/src/components/Header.jsx
import { useRef } from "react";
import { useNavigate } from "react-router-dom";

const Header = ({
  searchTerm,
  onSearchChange,
  suggestions,
  onSuggestionClick,
  clearSearch,
  isSuggestionOpen,
  setIsSuggestionOpen,
  cartCount,
}) => {
  const inputRef = useRef(null);
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    onSearchChange(e.target.value);
  };

  const handleSuggestionSelect = (name) => {
    onSuggestionClick(name);
    inputRef.current?.blur();
  };

  return (
    <header className="header">
      <div className="header-inner">
        {/* LOGO */}
        <div className="logo-block">
          <span className="logo-pill">Trizen</span>
          <span className="logo-subtitle">Mini-Mart</span>
        </div>

        {/* SEARCH */}
        <div className="search-wrapper">
          <div className="search-box">
            <input
              ref={inputRef}
              type="text"
              value={searchTerm}
              placeholder="Search for products, brands and more…"
              className="search-input"
              onChange={handleInputChange}
              onFocus={() => {
                if (suggestions.length > 0) setIsSuggestionOpen(true);
              }}
            />
            {searchTerm && (
              <button className="search-clear" onClick={clearSearch}>
                ✕
              </button>
            )}
            <button className="search-btn" type="button">
              🔍
            </button>
          </div>

          {isSuggestionOpen && suggestions.length > 0 && (
            <ul className="suggestions-list">
              {suggestions.map((item) => (
                <li
                  key={item._id}
                  className="suggestion-item"
                  onMouseDown={() => handleSuggestionSelect(item.name)}
                >
                  <span className="suggestion-name">{item.name}</span>
                  <span className="suggestion-meta">{item.category}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* NAV */}
        <nav className="nav-links">
          <button
            className="nav-link ghost"
            onClick={() => alert("Seller registration coming soon!")}
          >
            Become a Seller
          </button>

          <button
            className="nav-link ghost"
            onClick={() => alert("More features will be added soon!")}
          >
            More
          </button>

          <button
            className="nav-link primary"
            onClick={() => navigate("/cart")}
          >
            Cart ({cartCount})
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Header;
