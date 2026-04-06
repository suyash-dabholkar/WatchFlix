/* WatchlistPage Component - Suyash | 24BCE2189 */
import React, { useMemo, useState } from 'react';
import movieDatabase_24BCE2189 from '../data/movieDatabase_24BCE2189';
import PosterImageSuyash24BCE2189 from './PosterImage_Suyash_24BCE2189';
import { formatMinutes_24BCE2189 } from '../utils/helpers_24BCE2189';

function WatchlistPage_Suyash_24BCE2189({
  watchlist,
  onRemove,
  onStatusChange,
  onSelect,
  ratings,
  watchTime,
  reviews,
  onMoveItem,
  onAdjustProgress
}) {
  const [statusFilter_Suyash, setStatusFilter_Suyash] = useState('all');
  const [viewMode_24BCE2189, setViewMode_24BCE2189] = useState('list');

  const statusCounts_24BCE2189 = useMemo(() => ({
    all: watchlist.length,
    watching: watchlist.filter((item) => item.status === 'watching').length,
    completed: watchlist.filter((item) => item.status === 'completed').length,
    plan_to_watch: watchlist.filter((item) => item.status === 'plan_to_watch').length
  }), [watchlist]);

  const filteredWatchlist_24BCE2189 = useMemo(() => {
    if (statusFilter_Suyash === 'all') {
      return watchlist;
    }
    return watchlist.filter((item) => item.status === statusFilter_Suyash);
  }, [statusFilter_Suyash, watchlist]);

  const getMovieById_Suyash = (id) => movieDatabase_24BCE2189.find((movie) => movie.id === id);

  return (
    <div className="watchlist-page-shell-24BCE2189">
      <div className="watchlist-header-24BCE2189">
        <div>
          <h1 className="watchlist-title">My Watchlist</h1>
          <p className="watchlist-count">{watchlist.length} title{watchlist.length !== 1 ? 's' : ''} saved</p>
        </div>
        <div className="view-toggle-24BCE2189">
          <button className={viewMode_24BCE2189 === 'list' ? 'active' : ''} onClick={() => setViewMode_24BCE2189('list')}>List</button>
          <button className={viewMode_24BCE2189 === 'grid' ? 'active' : ''} onClick={() => setViewMode_24BCE2189('grid')}>Grid</button>
        </div>
      </div>

      <div className="watchlist-status-tabs">
        {[
          { key: 'all', label: 'All' },
          { key: 'watching', label: 'Watching' },
          { key: 'completed', label: 'Completed' },
          { key: 'plan_to_watch', label: 'Plan to Watch' }
        ].map((tab) => (
          <button key={tab.key} className={`status-tab ${statusFilter_Suyash === tab.key ? 'active' : ''}`} onClick={() => setStatusFilter_Suyash(tab.key)}>
            {tab.label}
            <span className="status-count-badge">{statusCounts_24BCE2189[tab.key]}</span>
          </button>
        ))}
      </div>

      {filteredWatchlist_24BCE2189.length ? (
        <div className={viewMode_24BCE2189 === 'grid' ? 'watchlist-grid-24BCE2189' : 'watchlist-list-24BCE2189'}>
          {filteredWatchlist_24BCE2189.map((item, index) => {
            const movie = getMovieById_Suyash(item.movieId);
            if (!movie) {
              return null;
            }

            const userRating = ratings[movie.id];
            const reviewPreview = reviews[movie.id];
            return (
              <div key={item.movieId} className={`watchlist-item-suyash ${viewMode_24BCE2189 === 'grid' ? 'watchlist-item-grid-24BCE2189' : ''}`} onClick={() => onSelect(movie)}>
                <div className="watchlist-poster-wrapper-24BCE2189">
                  <PosterImageSuyash24BCE2189 movie={movie} className="watchlist-item-poster" style={{ width: '100%', height: '100%' }} />
                </div>

                <div className="watchlist-item-info">
                  <div className="watchlist-item-title">{movie.title}</div>
                  <div className="watchlist-item-meta">{movie.year} • {movie.genre.slice(0, 2).join(', ')}</div>

                  <div className="watch-progress-24BCE2189">
                    <div className="watch-progress-header-24BCE2189">
                      <span>{movie.type === 'anime' ? `${item.progressCurrent}/${item.progressTotal} episodes` : `${item.progressPercent}% watched`}</span>
                      <span>{formatMinutes_24BCE2189(watchTime[movie.id] || 0)}</span>
                    </div>
                    <div className="watch-progress-bar-24BCE2189">
                      <div className="watch-progress-fill-24BCE2189" style={{ width: `${item.progressPercent}%` }} />
                    </div>
                  </div>

                  {reviewPreview && <div className="watchlist-review-preview-24BCE2189">“{reviewPreview.slice(0, 80)}{reviewPreview.length > 80 ? '…' : ''}”</div>}
                </div>

                <div className="watchlist-item-side-24BCE2189" onClick={(event) => event.stopPropagation()}>
                  {userRating && <div className="watchlist-item-stars">{'★'.repeat(userRating)}{'☆'.repeat(5 - userRating)}</div>}

                  <select className="watchlist-status-select" value={item.status} onChange={(event) => onStatusChange(item.movieId, event.target.value)}>
                    <option value="plan_to_watch">Plan to Watch</option>
                    <option value="watching">Watching</option>
                    <option value="completed">Completed</option>
                  </select>

                  <div className="watchlist-mini-actions-24BCE2189">
                    <button className="watchlist-order-btn-24BCE2189" onClick={() => onMoveItem(item.movieId, 'up')} disabled={index === 0}>↑</button>
                    <button className="watchlist-order-btn-24BCE2189" onClick={() => onMoveItem(item.movieId, 'down')} disabled={index === filteredWatchlist_24BCE2189.length - 1}>↓</button>
                    <button className="watchlist-order-btn-24BCE2189" onClick={() => onAdjustProgress(item.movieId, 'up')}>+ Progress</button>
                    <button className="watchlist-order-btn-24BCE2189" onClick={() => onAdjustProgress(item.movieId, 'down')}>-</button>
                    <button className="watchlist-remove-btn" onClick={() => onRemove(item.movieId)}>✕</button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="empty-state-24BCE2189">
          <div className="empty-state-icon">🎞</div>
          <div className="empty-state-title">Nothing here yet</div>
          <div className="empty-state-text">Browse titles and start building your queue.</div>
        </div>
      )}
    </div>
  );
}

export default WatchlistPage_Suyash_24BCE2189;
