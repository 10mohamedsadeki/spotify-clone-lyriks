import React, { useState, useEffect } from 'react';
import { FiSearch } from 'react-icons/fi';
import Search from '../pages/Search'; // نعرض نتائج البحث مباشرة

const Searchbar = () => {
  const [searchTerm, setSearchTerm] = useState('');

 
  useEffect(() => {
    console.log('🔍 Searching for:', searchTerm);
  }, [searchTerm]);

  return (
    <div className="p-2 text-gray-400 focus-within:text-gray-600 flex flex-col w-full">
      <div className="flex flex-row justify-start items-center">
        <FiSearch aria-hidden="true" className="w-5 h-5 ml-4" />
        <input
          name="search-field"
          id="search-field"
          className="flex-1 bg-transparent border-none placeholder-gray-500 outline-none text-base text-white p-4"
          placeholder="Search songs or artists..."
          type="search"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

  
      {searchTerm && (
        <div className="mt-6">
          <Search searchTerm={searchTerm} />
        </div>
      )}
    </div>
  );
};

export default Searchbar;
