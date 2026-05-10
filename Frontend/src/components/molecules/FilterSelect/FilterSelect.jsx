import './FilterSelect.css';

const FilterSelect = ({ label, options, value, onChange, id }) => {
  return (
    <div className="filter-select">
      {label && <label className="filter-select__label" htmlFor={id}>{label}</label>}
      <select
        id={id}
        className="filter-select__input"
        value={value}
        onChange={onChange}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
};

export default FilterSelect;
