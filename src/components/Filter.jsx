export default function Filter({ courseTypes, setFilterType }) {
  return (
    <div>
      <h3>Filter by Course Type</h3>
      <select onChange={(e) => setFilterType(Number(e.target.value) || null)}>
        <option value="">All</option>
        {courseTypes.map((type) => (
          <option key={type.id} value={type.id}>{type.name}</option>
        ))}
      </select>
    </div>
  );
}
