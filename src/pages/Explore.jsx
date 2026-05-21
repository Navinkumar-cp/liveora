import React, { useState } from 'react';
import { dummyPGs } from '../data/dummyPGs';
import PGCard from '../components/pg/PGCard';
import './Explore.css';

const Explore = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('All');

  const filteredPGs = dummyPGs.filter(pg => {
    const matchesSearch = pg.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          pg.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === 'All' || pg.type === filterType;
    return matchesSearch && matchesType;
  });

  return (
    <div className="explore-page">
      <div className="explore-header">
        <h1>Explore PGs</h1>
        <p>Find the best accommodations that suit your lifestyle.</p>
      </div>

      <div className="explore-controls">
        <div className="search-bar">
          <input 
            type="text" 
            placeholder="Search by name or location..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="filter-panel">
          <select value={filterType} onChange={(e) => setFilterType(e.target.value)}>
            <option value="All">All Types</option>
            <option value="Boys">Boys Only</option>
            <option value="Girls">Girls Only</option>
            <option value="Co-ed">Co-ed</option>
          </select>
        </div>
      </div>

      <div className="pg-grid">
        {filteredPGs.length > 0 ? (
          filteredPGs.map(pg => <PGCard key={pg.id} pg={pg} />)
        ) : (
          <div className="no-results">
            <h3>No properties found</h3>
            <p>Try adjusting your search or filters.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Explore;
