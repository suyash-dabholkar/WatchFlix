/* MovieCard Component - Suyash | 24BCE2189 */
import React from 'react';
import PosterImageSuyash24BCE2189 from './PosterImage_Suyash_24BCE2189';

function MovieCard_Suyash_24BCE2189({
  movie,
  onSelect,
  onToggleWatchlist,
  isInWatchlist,
  isPremiumUser,
  userRating,
  onQuickRate,
  onShare
}) {
  const isLocked_24BCE2189 = movie.premium && !isPremiumUser;

  return (
    <article className={`movie-card-suyash animate-in ${isLocked_24BCE2189 ? 'card-locked-24BCE2189' : ''}`} onClick={() => onSelect(movie)}>
      <div className="movie-card-tilt-24BCE2189">
        <PosterImageSuyash24BCE2189 movie={movie} className="movie-poster-24BCE2189" />

        <div className="movie-card-rating">
          <span>★</span>
          <span>{movie.rating}</span>
        </div>

        {movie.premium && <span className="premium-badge-24BCE2189">Premium</span>}

        {isLocked_24BCE2189 && (
          <div className="card-lock-overlay-24BCE2189">
            <span className="lock-icon-suyash">🔒</span>
            <span className="lock-text-suyash">Premium</span>
          </div>
        )}

        <div className="movie-card-overlay">
          <div className="movie-card-topline-24BCE2189">
            <div className="movie-card-title">{movie.title}</div>
            <div className="movie-card-year">{movie.year} • {movie.type === 'anime' ? 'Anime' : 'Movie'}</div>
          </div>

          <p className="movie-card-description-24BCE2189">{movie.description}</p>

          <div className="movie-card-tags-24BCE2189">
            {movie.genre.slice(0, 3).map((genre) => <span key={genre} className="movie-tag-24BCE2189">{genre}</span>)}
          </div>

          <div className="movie-card-toolbar-24BCE2189" onClick={(event) => event.stopPropagation()}>
            <button className={`card-action-btn ${isInWatchlist ? 'in-watchlist' : ''}`} onClick={() => onToggleWatchlist(movie)}>
              {isInWatchlist ? '✓' : '+'}
            </button>
            <button className="card-action-btn" onClick={() => onQuickRate(movie.id, userRating === 5 ? 4 : 5)} title="Quick rate">
              ★
            </button>
            <button className="card-action-btn" onClick={() => onShare(movie, 'twitter')} title="Share to Twitter">
              T
            </button>
            <button className="card-action-btn" onClick={() => onShare(movie, 'copy')} title="Copy link">
              C
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

export default MovieCard_Suyash_24BCE2189;
