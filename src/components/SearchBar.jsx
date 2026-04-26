import { useRef, useEffect } from 'react';

export const SearchBar = ({ onSearch }) => {
  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current.focus(); // Requirement: useRef usage
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (inputRef.current.value.trim()) {
      onSearch(inputRef.current.value);
      inputRef.current.value = "";
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 justify-center my-6">
      <input 
        ref={inputRef}
        type="text" 
        placeholder="Search City (e.g. Manila)" 
        className="p-2 border rounded-lg shadow-sm w-full max-w-xs text-black"
      />
      <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
        Search
      </button>
    </form>
  );
};