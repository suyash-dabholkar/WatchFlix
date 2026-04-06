/* ScrollRow Component - Suyash | 24BCE2189 */
import React, { useRef } from 'react';
import MovieCardSuyash24BCE2189 from './MovieCard_Suyash_24BCE2189';

function ScrollRow_Suyash_24BCE2189({
  title,
  subtitle,
  movies,
  onSelect,
  onToggleWatchlist,
  watchlist,
  isPremiumUser,
  badge,
  ratings,
  onRate,
  onShare
}) {
  const scrollRef_24BCE2189 = useRef(null);
  const isInWatchlist_Suyash = (movieId) => watchlist.some((item) => item.movieId === movieId);

  const scroll_Suyash = (direction) => {
    if (!scrollRef_24BCE2189.current) {
      return;
    }
    scrollRef_24BCE2189.current.scrollBy({ left: direction * 360, behavior: 'smooth' });
  };

  if (!movies?.length) {
    return null;
  }

  return (
    <section className="scroll-section-24BCE2189">
      <div className="scroll-header-suyash">
        <div>
          <h2 className="scroll-title-24BCE2189">{title} {badge && <span className="scroll-badge-suyash">{badge}</span>}</h2>
          {subtitle && <p className="scroll-subtitle-suyash">{subtitle}</p>}
        </div>
        <div className="scroll-nav-24BCE2189">
          <button className="scroll-nav-btn-suyash" onClick={() => scroll_Suyash(-1)}>←</button>
          <button className="scroll-nav-btn-suyash" onClick={() => scroll_Suyash(1)}>→</button>
        </div>
      </div>
      <div className="scroll-row-24BCE2189" ref={scrollRef_24BCE2189}>
        {movies.map((movie) => (
          <div key={movie.id} className="scroll-card-wrapper-suyash">
            <MovieCardSuyash24BCE2189
              movie={movie}
              onSelect={onSelect}
              onToggleWatchlist={onToggleWatchlist}
              isInWatchlist={isInWatchlist_Suyash(movie.id)}
              isPremiumUser={isPremiumUser}
              userRating={ratings[movie.id]}
              onQuickRate={onRate}
              onShare={onShare}
            />
          </div>
        ))}
      </div>
    </section>
  );
}

export default ScrollRow_Suyash_24BCE2189;
