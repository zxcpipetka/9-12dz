function Filter({ value, onChange }) {
  return (
    <label className="filter">
      Find contacts by name
      <input
        type="text"
        value={value}
        onChange={e => onChange(e.target.value)}
      />
    </label>
  );
}

export default Filter;
