import { useState } from 'react';
import Input from '../../atoms/Input/Input';
import './SearchBar.css';

const SearchBar = ({ onSearch, placeholder = 'Cari booking...' }) => {
  const [query, setQuery] = useState('');

  const handleChange = (e) => {
    setQuery(e.target.value);
    onSearch(e.target.value);
  };

  return (
    <div className="search-bar">
      <Input
        id="search-input"
        type="text"
        placeholder={placeholder}
        value={query}
        onChange={handleChange}
        icon="🔍"
      />
    </div>
  );
};

export default SearchBar;
