import { useState } from "react";
import './SearchBar.css';

function SearchBar({ value, onChange }) {
    const handleChange = (event) => {
        onChange(event.target.value);
    };

    return (
        <div className="search-bar-wrapper">
            <div className="search-bar">
                <svg className="search-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="11" cy="11" r="8" />
                    <line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
                <input
                    type="text"
                    className="search-input"
                    placeholder="Search by name, email, or department…"
                    value={value}
                    onChange={handleChange}
                />
                {value && (
                    <button className="search-clear" onClick={() => onChange('')}>
                        ✕
                    </button>
                )}
            </div>
        </div>
    );
}

export default SearchBar;