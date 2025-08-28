import React from 'react';
import TextField from '@mui/material/TextField';
import SearchIcon from '@mui/icons-material/Search';

const SearchBar = ({ placeholder, onChange, onSubmit }) => {
  const handleChange = (event) => {
    const { value } = event.target;
    onChange(value);
  };

  return (
      <div className="relative">
        <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
        </div>
        <TextField
          onChange={handleChange}
          type="search"
          style={{ width: "440px" }}
          id="default-search"
          className="block w-120 p-4 pr-12 text-sm text-white rounded-lg focus:ring-blue-500 focus:border-blue-500 bg-gray-700 border-gray-600 dark:focus:ring-blue-500"
          placeholder={placeholder}
          required
          InputProps={{
            startAdornment: (
              <SearchIcon className="text-gray-500" />
            ),
            sx: { color: 'white' }, // Set text color
          }}
        />
      <button onClick={onSubmit} type="submit" className="text-white absolute end-2.5 bottom-2.5 bg-purple-700 hover:bg-purple-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-3 py-1.5">Search</button>
    </div>
  );
};

export default SearchBar;
