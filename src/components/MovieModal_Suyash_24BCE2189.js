/* MovieModal Component - Suyash | 24BCE2189 */
import React, { useState } from 'react';
import { premiumGenres_24BCE2189 } from '../data/movieDatabase_24BCE2189';
import { formatMinutes_24BCE2189, getTrailerId_24BCE2189 } from '../utils/helpers_24BCE2189';

function MovieModal_Suyash_24BCE2189({
  movie,
  onClose,
  onToggleWatchlist,
  isInWatchlist,
  userRating,
  onRate,
  isPremiumUser,
  onShare,
  review,
  onReviewChange,
  watchTimeMinutes,
  connectedPlatforms
}) {
  const [showTrailer_24BCE2189, setShowTrailer_24BCE2189] = useState(false);

  if (!movie) {
    return null;
  }

  const isLocked_24BCE2189 = movie.premium && !isPremiumUser;
  const trailerId_24BCE2189 = getTrailerId_24BCE2189(movie.id);

  return (
    <div className="modal-overlay-24BCE2189" onClick={onClose}>
      <div className="modal-content-suyash" onClick={(event) => event.stopPropagation()}>
        <div className="modal-header">
          {movie.backdrop && <img src={movie.backdrop} alt={movie.title} className="modal-backdrop" />}
          <div className="modal-backdrop-placeholder" style={{ background: `linear-gradient(135deg, ${movie.color} 0%, ${movie.color}bb 60%, transparent 100%)` }}>
            <span>{movie.emoji}</span>
          </div>
          <div className="modal-header-overlay" />
          <button className="modal-close-btn" onClick={onClose}>✕</button>
          {movie.premium && <div className="modal-premium-tag-24BCE2189">Premium</div>}
        </div>

        <div className="modal-body">
          <h2 className="modal-title">{movie.title}</h2>

          <div className="modal-meta">
            <span className="modal-meta-item">📅 {movie.year}</span>
            <span className="modal-meta-item">⏱ {movie.runtime}</span>
            <span className="modal-meta-item">★ {movie.rating}/10</span>
            <span className="modal-meta-item">Watch time: {formatMinutes_24BCE2189(watchTimeMinutes)}</span>
          </div>

          <div className="modal-genre-tags">
            {movie.genre.map((genre) => (
              <span key={genre} className={`genre-tag ${premiumGenres_24BCE2189.includes(genre) ? 'genre-tag-premium-24BCE2189' : ''}`}>{genre}</span>
            ))}
          </div>

          <p className="modal-description">{movie.description}</p>

          <div className="modal-info-grid-24BCE2189">
            <div className="modal-info-card-24BCE2189">
              <div className="rating-label">Cast</div>
              <div className="cast-list-suyash">
                {movie.cast?.map((actor) => <span key={actor} className="cast-chip-24BCE2189">{actor}</span>)}
              </div>
            </div>
            <div className="modal-info-card-24BCE2189">
              <div className="rating-label">Available On</div>
              <div className="cast-list-suyash">
                {connectedPlatforms.map((platform) => <span key={platform} className="cast-chip-24BCE2189">{platform}</span>)}
              </div>
            </div>
          </div>

          {isLocked_24BCE2189 ? (
            <div className="premium-lock-msg-24BCE2189">
              <span>🔒</span>
              <span>Upgrade to Premium to add this title to your watchlist.</span>
            </div>
          ) : (
            <div className="modal-actions">
              <button className={`modal-btn ${isInWatchlist ? 'modal-btn-secondary' : 'modal-btn-primary'}`} onClick={() => onToggleWatchlist(movie)}>
                {isInWatchlist ? 'In Watchlist' : 'Add to Watchlist'}
              </button>
              <button className="modal-btn modal-btn-secondary" onClick={() => setShowTrailer_24BCE2189(true)}>Watch Trailer</button>
              <button className="modal-btn modal-btn-secondary" onClick={() => onShare(movie, 'twitter')}>Share to Twitter</button>
              <button className="modal-btn modal-btn-secondary" onClick={() => onShare(movie, 'copy')}>Copy Link</button>
            </div>
          )}

          <div className="rating-section">
            <div className="rating-label">Your Rating</div>
            <div className="star-rating-24BCE2189">
              {[1, 2, 3, 4, 5].map((star) => (
                <button key={star} className={`star-btn ${star <= (userRating || 0) ? 'filled' : ''}`} onClick={() => onRate(movie.id, star)}>★</button>
              ))}
            </div>
          </div>

          <div className="rating-section">
            <div className="rating-label">Personal Notes</div>
            <textarea
              className="review-textarea-24BCE2189"
              value={review}
              onChange={(event) => onReviewChange(movie.id, event.target.value)}
              placeholder="Write your personal review or notes here..."
            />
          </div>
        </div>
      </div>

      {showTrailer_24BCE2189 && (
        <div className="trailer-overlay-24BCE2189" onClick={() => setShowTrailer_24BCE2189(false)}>
          <div className="trailer-shell-24BCE2189" onClick={(event) => event.stopPropagation()}>
            <button className="modal-close-btn trailer-close-24BCE2189" onClick={() => setShowTrailer_24BCE2189(false)}>✕</button>
            <iframe
              title={`${movie.title} trailer`}
              src={`https://www.youtube.com/embed/${trailerId_24BCE2189}`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
      )}
    </div>
  );
}

export default MovieModal_Suyash_24BCE2189;
