import { useState, useEffect, useCallback } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { productService } from '../services';
import { categories } from '../data/products';
import './Products.css';

const sortOptions = [
  { label: 'Relevance',          value: 'relevance' },
  { label: 'Price: Low to High', value: 'price_asc' },
  { label: 'Price: High to Low', value: 'price_desc' },
  { label: 'Top Rated',          value: 'rating' },
  { label: 'Best Discount',      value: 'discount' },
];

function SkeletonCard() {
  return (
    <div className="skeleton-card" aria-hidden="true">
      <div className="sk-img" />
      <div className="sk-body">
        <div className="sk-line sk-short" />
        <div className="sk-line sk-long" />
        <div className="sk-line sk-med" />
        <div className="sk-line sk-btn" />
      </div>
    </div>
  );
}

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [sort, setSort]               = useState('relevance');
  const [inStockOnly, setInStockOnly] = useState(false);
  const [priceRange, setPriceRange]   = useState([0, 5000]);
  const [products, setProducts]       = useState([]);
  const [pagination, setPagination]   = useState({ total: 0, page: 1, pages: 1 });
  const [loading, setLoading]         = useState(true);
  const [error, setError]             = useState('');

  const activeCategory = searchParams.get('category') || 'All';
  const searchQuery    = searchParams.get('search') || '';
  const page           = Number(searchParams.get('page') || 1);

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const params = {
        ...(activeCategory !== 'All' && { category: activeCategory }),
        ...(searchQuery && { search: searchQuery }),
        ...(inStockOnly && { inStock: true }),
        ...(priceRange[1] < 5000 && { maxPrice: priceRange[1] }),
        ...(sort !== 'relevance' && { sort }),
        page,
        limit: 12,
      };
      const data = await productService.getAll(params);
      setProducts(data.products);
      setPagination(data.pagination);
    } catch (err) {
      setError(err.message || 'Failed to load products');
    } finally {
      setLoading(false);
    }
  }, [activeCategory, searchQuery, inStockOnly, priceRange, sort, page]);

  useEffect(() => { fetchProducts(); }, [fetchProducts]);

  const clearAll = () => {
    setSearchParams({});
    setSort('relevance');
    setInStockOnly(false);
    setPriceRange([0, 5000]);
  };

  const setPage = (p) => setSearchParams((prev) => { const n = new URLSearchParams(prev); n.set('page', p); return n; });

  return (
    <div className="products-page">
      <aside className="filters-panel" aria-label="Product filters">
        <div className="filters-header">
          <h3>Filters</h3>
          <button className="clear-filters-btn" onClick={clearAll}>Clear All</button>
        </div>

        <div className="filter-group">
          <h4 id="cat-label">Category</h4>
          <div role="radiogroup" aria-labelledby="cat-label">
            {categories.map((cat) => (
              <label key={cat} className="filter-label">
                <input type="radio" name="category" checked={activeCategory === cat}
                  onChange={() => setSearchParams(cat === 'All' ? {} : { category: cat })} />
                {cat}
              </label>
            ))}
          </div>
        </div>

        <div className="filter-group">
          <h4>Price Range</h4>
          <div className="price-range-display">
            <span>&#8377;0</span><span>&#8377;{priceRange[1]}</span>
          </div>
          <input type="range" min={0} max={5000} step={50} value={priceRange[1]}
            onChange={(e) => setPriceRange([0, +e.target.value])}
            aria-label={`Maximum price: ${priceRange[1]}`} />
        </div>

        <div className="filter-group">
          <label className="filter-label">
            <input type="checkbox" checked={inStockOnly} onChange={(e) => setInStockOnly(e.target.checked)} />
            In Stock Only
          </label>
        </div>
      </aside>

      <div className="products-main">
        {searchQuery && (
          <div className="search-banner">
            <span>Results for <strong>&ldquo;{searchQuery}&rdquo;</strong></span>
            <button onClick={() => setSearchParams({})} className="clear-search-btn">&times; Clear</button>
          </div>
        )}

        <div className="products-toolbar">
          <p className="results-count" aria-live="polite" aria-atomic="true">
            {loading ? 'Loading...' : <><strong>{pagination.total}</strong> products found</>}
          </p>
          <label className="sort-label" htmlFor="sort-select">Sort by:</label>
          <select id="sort-select" value={sort} onChange={(e) => setSort(e.target.value)} className="sort-select">
            {sortOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
        </div>

        {error ? (
          <div className="no-results" role="alert">
            <div className="no-results-icon">&#9888;</div>
            <h3>Failed to load products</h3>
            <p>{error}</p>
            <button className="no-results-btn" onClick={fetchProducts}>Try Again</button>
          </div>
        ) : loading ? (
          <div className="products-grid-list" aria-busy="true">
            {Array.from({ length: 12 }).map((_, i) => <SkeletonCard key={i} />)}
          </div>
        ) : products.length === 0 ? (
          <div className="no-results" role="status">
            <div className="no-results-icon">&#128269;</div>
            <h3>No products found</h3>
            {searchQuery
              ? <p>No results for &ldquo;<strong>{searchQuery}</strong>&rdquo;.</p>
              : <p>No products match your current filters.</p>
            }
            <button className="no-results-btn" onClick={clearAll}>Clear Filters</button>
            <Link to="/upload-prescription" className="no-results-rx">
              Can&apos;t find your medicine? Upload a prescription
            </Link>
          </div>
        ) : (
          <>
            <div className="products-grid-list">
              {products.map((p) => <ProductCard key={p._id} product={{ ...p, id: p._id }} />)}
            </div>
            {pagination.pages > 1 && (
              <div className="pagination" aria-label="Pagination">
                <button disabled={page <= 1} onClick={() => setPage(page - 1)} className="page-btn">&#8592; Prev</button>
                {Array.from({ length: pagination.pages }, (_, i) => i + 1).map((p) => (
                  <button key={p} onClick={() => setPage(p)} className={`page-btn ${p === page ? 'active' : ''}`}>{p}</button>
                ))}
                <button disabled={page >= pagination.pages} onClick={() => setPage(page + 1)} className="page-btn">Next &#8594;</button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
