import { categories, liberiaCities } from '../data/constants';

export const SearchFilters = ({ filters, setFilters, onSubmit, compact = false }) => {
  const handleChange = (event) => {
    const { name, value } = event.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <form className={`filters ${compact ? 'compact' : ''}`} onSubmit={onSubmit}>
      <input name="q" value={filters.q} onChange={handleChange} placeholder="Search products, jobs, services..." />
      <select name="category" value={filters.category} onChange={handleChange}>
        <option value="">All Categories</option>
        {categories.map((item) => (
          <option key={item} value={item}>{item}</option>
        ))}
      </select>
      <select name="location" value={filters.location} onChange={handleChange}>
        <option value="">All Liberia</option>
        {liberiaCities.map((city) => (
          <option key={city} value={city}>{city}</option>
        ))}
      </select>
      <input type="number" min="0" name="minPrice" value={filters.minPrice} onChange={handleChange} placeholder="Min price" />
      <input type="number" min="0" name="maxPrice" value={filters.maxPrice} onChange={handleChange} placeholder="Max price" />
      <button className="btn btn-primary" type="submit">Apply</button>
    </form>
  );
};
