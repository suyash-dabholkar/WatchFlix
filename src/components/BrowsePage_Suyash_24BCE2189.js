/* BrowsePage Component - Suyash | 24BCE2189 */
import React, { useEffect, useMemo, useState } from 'react';
import movieDatabase_24BCE2189, { premiumGenres_24BCE2189 } from '../data/movieDatabase_24BCE2189';
import { filterMovies_Suyash, getGenres_Suyash_24BCE2189, getRecommendations_Suyash_24BCE2189 } from '../utils/helpers_24BCE2189';
import MovieCardSuyash24BCE2189 from './MovieCard_Suyash_24BCE2189';
import ScrollRowSuyash24BCE2189 from './ScrollRow_Suyash_24BCE2189';

const FEATURED_MOVIES_24BCE2189 = [1, 3, 19, 24];

function BrowsePage_Suyash_24BCE2189({
  onSelect,
  watchlist,
  onToggleWatchlist,
  ratings,
  isPremiumUser,
  onTogglePremium,
  onRate,
  onShare
}) {
  const [searchTerm_24BCE2189, setSearchTerm_24BCE2189] = useState('');
  const [genreFilter_Suyash, setGenreFilter_Suyash] = useState('All');
  const [typeFilter_24BCE2189, setTypeFilter_24BCE2189] = useState('all');
  const [sortBy_24BCE2189, setSortBy_24BCE2189] = useState('rating_desc');
  const [yearRange_24BCE2189, setYearRange_24BCE2189] = useState([1990, 2025]);
  const [heroIndex_24BCE2189, setHeroIndex_24BCE2189] = useState(0);

  const genres_Suyash = useMemo(() => getGenres_Suyash_24BCE2189(movieDatabase_24BCE2189), []);
  const featuredMovies_Suyash = useMemo(
    () => FEATURED_MOVIES_24BCE2189.map((id) => movieDatabase_24BCE2189.find((movie) => movie.id === id)).filter(Boolean),
    []
  );

  useEffect(() => {
    const interval = window.setInterval(() => {
      setHeroIndex_24BCE2189((previous) => (previous + 1) % featuredMovies_Suyash.length);
    }, 4200);
    return () => window.clearInterval(interval);
  }, [featuredMovies_Suyash.length]);

  const filteredMovies_24BCE2189 = useMemo(
    () => filterMovies_Suyash(movieDatabase_24BCE2189, searchTerm_24BCE2189, genreFilter_Suyash, typeFilter_24BCE2189, sortBy_24BCE2189, yearRange_24BCE2189),
    [genreFilter_Suyash, searchTerm_24BCE2189, sortBy_24BCE2189, typeFilter_24BCE2189, yearRange_24BCE2189]
  );

  const recommendations_24BCE2189 = useMemo(
    () => getRecommendations_Suyash_24BCE2189(watchlist, ratings, movieDatabase_24BCE2189),
    [ratings, watchlist]
  );

  const rows_24BCE2189 = useMemo(() => ({
    topRated: [...movieDatabase_24BCE2189].sort((a, b) => b.rating - a.rating).slice(0, 10),
    newReleases: [...movieDatabase_24BCE2189].sort((a, b) => b.year - a.year).slice(0, 10),
    animePicks: movieDatabase_24BCE2189.filter((movie) => movie.type === 'anime').slice(0, 10),
    awardWinners: movieDatabase_24BCE2189.filter((movie) => movie.rating >= 8.8).slice(0, 10)
  }), []);

  const activeHero_Suyash = featuredMovies_Suyash[heroIndex_24BCE2189];
  const isSearching_24BCE2189 =
    searchTerm_24BCE2189 ||
    genreFilter_Suyash !== 'All' ||
    typeFilter_24BCE2189 !== 'all' ||
    sortBy_24BCE2189 !== 'rating_desc' ||
    yearRange_24BCE2189[0] !== 1990 ||
    yearRange_24BCE2189[1] !== 2025;
  const isInWatchlist_24BCE2189 = (movieId) => watchlist.some((item) => item.movieId === movieId);

  return (
    <div className="browse-page-shell-24BCE2189">
      <section className="browse-hero-24BCE2189">
        <div className="browse-hero-backdrop-24BCE2189">
          {featuredMovies_Suyash.map((movie, index) => (
            <div
              key={movie.id}
              className={`hero-slide-24BCE2189 ${index === heroIndex_24BCE2189 ? 'active' : ''}`}
              style={{ backgroundImage: `linear-gradient(90deg, rgba(7,9,16,0.92) 15%, rgba(7,9,16,0.5) 60%, rgba(7,9,16,0.85) 100%), url(${movie.backdrop})` }}
            />
          ))}
        </div>

        <div className="hero-content hero-content-wide-24BCE2189">
          <div className="hero-badge">Featured carousel • 24BCE2189</div>
          <h1 className="hero-title">{activeHero_Suyash.title}</h1>
          <p className="hero-subtitle">{activeHero_Suyash.description}</p>

          <div className="hero-meta-row-24BCE2189">
            <span>★ {activeHero_Suyash.rating}</span>
            <span>{activeHero_Suyash.year}</span>
            <span>{activeHero_Suyash.genre.join(' • ')}</span>
          </div>

          <div className="hero-actions-24BCE2189">
            <button className="premium-toggle-btn-suyash" onClick={() => onToggleWatchlist(activeHero_Suyash)}>+ Add to Watchlist</button>
            <button className={`premium-toggle-btn-suyash ${isPremiumUser ? 'premium-active-24BCE2189' : ''}`} onClick={onTogglePremium}>
              {isPremiumUser ? 'Premium Active' : 'Try Premium'}
            </button>
          </div>

          <div className="hero-carousel-dots-24BCE2189">
            {featuredMovies_Suyash.map((movie, index) => (
              <button
                key={movie.id}
                className={`hero-dot-24BCE2189 ${index === heroIndex_24BCE2189 ? 'active' : ''}`}
                onClick={() => setHeroIndex_24BCE2189(index)}
              />
            ))}
          </div>
        </div>
      </section>

      <div className="browse-controls-panel-24BCE2189">
        <div className="search-bar-suyash">
          <span className="search-icon">⌕</span>
          <input
            className="search-input-24BCE2189"
            value={searchTerm_24BCE2189}
            onChange={(event) => setSearchTerm_24BCE2189(event.target.value)}
            placeholder="Search movies and anime..."
          />
        </div>

        <div className="filter-container-24BCE2189">
          <span className="filter-label">Type</span>
          {['all', 'movie', 'anime'].map((type) => (
            <button
              key={type}
              className={`filter-btn-suyash ${typeFilter_24BCE2189 === type ? 'active' : ''}`}
              onClick={() => setTypeFilter_24BCE2189(type)}
            >
              {type === 'all' ? 'All' : type === 'movie' ? 'Movies' : 'Anime'}
            </button>
          ))}
        </div>

        <div className="filter-container-24BCE2189">
          <span className="filter-label">Genre</span>
          {genres_Suyash.slice(0, 10).map((genre) => (
            <button
              key={genre}
              className={`filter-btn-suyash ${genreFilter_Suyash === genre ? 'active' : ''} ${premiumGenres_24BCE2189.includes(genre) ? 'filter-premium-24BCE2189' : ''}`}
              onClick={() => setGenreFilter_Suyash(genre)}
            >
              {genre}
            </button>
          ))}
        </div>

        <div className="advanced-filters-24BCE2189">
          <label className="sort-select-shell-24BCE2189">
            <span className="filter-label">Sort</span>
            <select className="sort-select-24BCE2189" value={sortBy_24BCE2189} onChange={(event) => setSortBy_24BCE2189(event.target.value)}>
              <option value="rating_desc">Rating High-Low</option>
              <option value="rating_asc">Rating Low-High</option>
              <option value="year_desc">Year Newest</option>
              <option value="year_asc">Year Oldest</option>
              <option value="title_asc">A-Z</option>
              <option value="title_desc">Z-A</option>
            </select>
          </label>

          <div className="year-range-24BCE2189">
            <div className="filter-label">Year Range</div>
            <div className="year-range-values-24BCE2189">{yearRange_24BCE2189[0]} - {yearRange_24BCE2189[1]}</div>
            <input type="range" min="1990" max="2025" value={yearRange_24BCE2189[0]} onChange={(event) => setYearRange_24BCE2189(([_, max]) => [Math.min(Number(event.target.value), max), max])} />
            <input type="range" min="1990" max="2025" value={yearRange_24BCE2189[1]} onChange={(event) => setYearRange_24BCE2189(([min]) => [min, Math.max(Number(event.target.value), min)])} />
          </div>
        </div>
      </div>

      {isSearching_24BCE2189 ? (
        filteredMovies_24BCE2189.length ? (
          <div className="movies-grid-24BCE2189">
            {filteredMovies_24BCE2189.map((movie) => (
              <MovieCardSuyash24BCE2189
                key={movie.id}
                movie={movie}
                onSelect={onSelect}
                onToggleWatchlist={onToggleWatchlist}
                isInWatchlist={isInWatchlist_24BCE2189(movie.id)}
                isPremiumUser={isPremiumUser}
                userRating={ratings[movie.id]}
                onQuickRate={onRate}
                onShare={onShare}
              />
            ))}
          </div>
        ) : (
          <div className="empty-state-24BCE2189">
            <div className="empty-state-icon">⌕</div>
            <div className="empty-state-title">No results found</div>
            <div className="empty-state-text">Try adjusting your search, year range, or sort.</div>
          </div>
        )
      ) : (
        <>
          <ScrollRowSuyash24BCE2189 title="Top Rated" subtitle="Highest rated picks on WatchFlix" badge="★" movies={rows_24BCE2189.topRated} onSelect={onSelect} onToggleWatchlist={onToggleWatchlist} watchlist={watchlist} isPremiumUser={isPremiumUser} ratings={ratings} onRate={onRate} onShare={onShare} />
          <ScrollRowSuyash24BCE2189 title="New Releases" subtitle="Recently released titles" badge="⏱" movies={rows_24BCE2189.newReleases} onSelect={onSelect} onToggleWatchlist={onToggleWatchlist} watchlist={watchlist} isPremiumUser={isPremiumUser} ratings={ratings} onRate={onRate} onShare={onShare} />
          <ScrollRowSuyash24BCE2189 title="Anime Picks" subtitle="Battle-tested anime marathon queue" badge="⚔" movies={rows_24BCE2189.animePicks} onSelect={onSelect} onToggleWatchlist={onToggleWatchlist} watchlist={watchlist} isPremiumUser={isPremiumUser} ratings={ratings} onRate={onRate} onShare={onShare} />
          <ScrollRowSuyash24BCE2189 title="Award Winners" subtitle="Critically acclaimed favorites" badge="🏆" movies={rows_24BCE2189.awardWinners} onSelect={onSelect} onToggleWatchlist={onToggleWatchlist} watchlist={watchlist} isPremiumUser={isPremiumUser} ratings={ratings} onRate={onRate} onShare={onShare} />

          {watchlist.length > 0 && (
            <ScrollRowSuyash24BCE2189 title="Recommended For You" subtitle="Based on your watchlist and ratings" badge="✨" movies={recommendations_24BCE2189} onSelect={onSelect} onToggleWatchlist={onToggleWatchlist} watchlist={watchlist} isPremiumUser={isPremiumUser} ratings={ratings} onRate={onRate} onShare={onShare} />
          )}

          <div className="section-divider-24BCE2189">
            <h2 className="section-grid-title-suyash">All Titles</h2>
            <p className="section-grid-subtitle-suyash">Every movie and anime poster in the catalog</p>
          </div>

          <div className="movies-grid-24BCE2189">
            {movieDatabase_24BCE2189.map((movie) => (
              <MovieCardSuyash24BCE2189
                key={`grid-${movie.id}`}
                movie={movie}
                onSelect={onSelect}
                onToggleWatchlist={onToggleWatchlist}
                isInWatchlist={isInWatchlist_24BCE2189(movie.id)}
                isPremiumUser={isPremiumUser}
                userRating={ratings[movie.id]}
                onQuickRate={onRate}
                onShare={onShare}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default BrowsePage_Suyash_24BCE2189;
