import React, { useEffect, useState } from 'react';
import './App.css';

function App() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const searchTerm = query.trim();

    if (!searchTerm) {
      setResults([]);
      setLoading(false);
      setError('');
      return undefined;
    }

    const delayDebounceFn = setTimeout(() => {
      fetchResults(searchTerm);
    }, 250);

    return () => clearTimeout(delayDebounceFn);
  }, [query]);

  const fetchResults = async (searchTerm) => {
    setLoading(true);
    setError('');

    try {
      const res = await fetch(
        `http://localhost:5000/api/search?q=${encodeURIComponent(searchTerm)}`,
      );

      if (!res.ok) {
        throw new Error(`Request failed with status ${res.status}`);
      }

      const data = await res.json();
      setResults(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error('Fetch error:', err);
      setResults([]);
      setError('Could not reach the search server. Make sure it is running on port 5000.');
    } finally {
      setLoading(false);
    }
  };

  const hasSearch = query.trim().length > 0;

  return (
    <main className="app-shell">
      <section className="hero-card">
        <div className="eyebrow">Bangalore postal lookup</div>
        <h1>BLR Pincode Explorer</h1>
        <p className="subtitle">
          Search by area name or pincode to find the matching Bangalore locality.
        </p>

        <label className="search-field" htmlFor="search-input">
          <svg className="search-icon" aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          <input
            id="search-input"
            type="text"
            placeholder="Try HSR, Whitefield, or 560034"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoComplete="off"
          />
        </label>

        <div className="status-row" aria-live="polite">
          {loading && <span>Searching...</span>}
          {!loading && error && <span className="error-text">{error}</span>}
          {!loading && !error && hasSearch && results.length > 0 && (
            <span>{results.length} result{results.length === 1 ? '' : 's'} found</span>
          )}
          {!loading && !error && hasSearch && results.length === 0 && (
            <span>No matching area found</span>
          )}
          {!loading && !hasSearch && <span>Start typing to search</span>}
        </div>

        <div className="results-list">
          {results.map((item) => (
            <article key={`${item.area}-${item.pincode}`} className="result-card">
              <div>
                <h2>{item.area}</h2>
                <p>Area in Bangalore</p>
              </div>
              <strong>{item.pincode}</strong>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

export default App;