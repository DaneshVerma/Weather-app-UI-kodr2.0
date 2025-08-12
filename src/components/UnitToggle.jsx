const UnitToggle = ({ unit, setUnit }) => (
    <div className="flex gap-2 items-center">
      <button
        className={`px-3 py-1 cursor-pointer rounded ${unit==='C' ? 'bg-blue-500 text-white' : 'bg-gray-200'}`}
        onClick={() => setUnit('C')}
        type="button"
      >°C</button>
      <button
        className={`px-3 py-1 cursor-pointer rounded ${unit==='F' ? 'bg-blue-500 text-white' : 'bg-gray-200'}`}
        onClick={() => setUnit('F')}
        type="button"
      >°F</button>
    </div>
  );

export default UnitToggle;
  