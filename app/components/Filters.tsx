interface MapFiltersProps {
  showPoints: boolean;               
  onChange: (value: boolean) => void; 
}

export const MapFilters = ({ showPoints, onChange }: MapFiltersProps) => {
  return (
    <div className="absolute top-10 right-10 bg-stone-400 bg-opacity-10 p-2 rounded shadow z-410">
      <h3 className="font-bold mb-2">Filters</h3>
      <div>
        <label className="flex items-center space-x-2">
          <input
            type="checkbox"
            className="form-checkbox"
            checked={showPoints}      
            onChange={e => onChange(e.target.checked)} 
          />
          <span>Show Points</span>
        </label>
      </div>
    </div>
  );
};
