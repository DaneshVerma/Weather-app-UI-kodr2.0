// components/SearchBar.jsx
export default function SearchBar({ value, onChange, onSearch }) {
    return (
      <form
        className="w-full md:w-1/2 px-4 py-2 rounded-lg border border-gray-300 flex"
        onSubmit={e => { e.preventDefault(); onSearch(value); }}
      >
        <input
          value={value}
          onChange={e => onChange(e.target.value)}
          className="flex-1 bg-transparent focus:outline-none"
          placeholder="Search city..."
        />
        <button type="submit" className="ml-2 cursor-pointer text-blue-600 font-bold">Search</button>
      </form>
    );
  }
  