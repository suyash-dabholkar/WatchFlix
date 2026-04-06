/* StatsPage Component - Suyash | 24BCE2189 */
import React, { useMemo } from 'react';
import movieDatabase_24BCE2189 from '../data/movieDatabase_24BCE2189';
import { formatShortDate_24BCE2189, getMostWatchedGenre_24BCE2189 } from '../utils/helpers_24BCE2189';

function ProgressRingSuyash24BCE2189({ label, value, max, accent, suffix = '%' }) {
  const radius = 56;
  const circumference = 2 * Math.PI * radius;
  const percent = max > 0 ? Math.min(100, Math.round((value / max) * 100)) : 0;
  const offset = circumference - (percent / 100) * circumference;

  return (
    <div className="progress-ring-card-24BCE2189">
      <svg viewBox="0 0 140 140" className="progress-ring-svg-24BCE2189">
        <circle cx="70" cy="70" r={radius} className="progress-ring-track-24BCE2189" />
        <circle
          cx="70"
          cy="70"
          r={radius}
          className="progress-ring-fill-24BCE2189"
          style={{ stroke: accent, strokeDasharray: circumference, strokeDashoffset: offset }}
        />
      </svg>
      <div className="progress-ring-copy-24BCE2189">
        <strong>{value}{suffix}</strong>
        <span>{label}</span>
      </div>
    </div>
  );
}

function StatsPage_Suyash_24BCE2189({ watchlist, ratings, totalWatchTimeLabel, dailyWatchTime, syncFeed }) {
  const stats_Suyash = useMemo(() => {
    const completed = watchlist.filter((item) => item.status === 'completed').length;
    const ratingValues = Object.values(ratings);
    const avgRating = ratingValues.length ? Number((ratingValues.reduce((sum, rating) => sum + rating, 0) / ratingValues.length).toFixed(1)) : 0;
    const mostWatchedGenre = getMostWatchedGenre_24BCE2189(watchlist, movieDatabase_24BCE2189);
    return {
      total: watchlist.length,
      completed,
      completionRate: watchlist.length ? Math.round((completed / watchlist.length) * 100) : 0,
      averageRatingPercent: avgRating ? Math.round((avgRating / 5) * 100) : 0,
      averageRating: avgRating,
      mostWatchedGenre
    };
  }, [ratings, watchlist]);

  const timelineItems_24BCE2189 = useMemo(() => (
    watchlist
      .map((item) => {
        const movie = movieDatabase_24BCE2189.find((entry) => entry.id === item.movieId);
        return movie ? { ...item, movie } : null;
      })
      .filter(Boolean)
      .sort((a, b) => new Date(b.addedAt) - new Date(a.addedAt))
      .slice(0, 6)
  ), [watchlist]);

  const maxDailyMinutes_24BCE2189 = Math.max(1, ...dailyWatchTime.map((day) => day.minutes));

  return (
    <div className="stats-container-24BCE2189">
      <div className="stats-header-24BCE2189">
        <div>
          <h1 className="stats-title">Your Stats</h1>
          <p className="stats-subtitle-24BCE2189">Watch time, completion trends, and recent activity.</p>
        </div>
        <div className="total-watchtime-card-24BCE2189">
          <span>Total Watch Time</span>
          <strong>{totalWatchTimeLabel}</strong>
        </div>
      </div>

      <div className="stats-rings-grid-24BCE2189">
        <ProgressRingSuyash24BCE2189 label="Completion Rate" value={stats_Suyash.completionRate} max={100} accent="var(--accent-primary)" />
        <ProgressRingSuyash24BCE2189 label="Average Rating" value={stats_Suyash.averageRatingPercent} max={100} accent="var(--accent-gold)" />
      </div>

      <div className="stats-grid">
        <div className="stat-card-suyash">
          <div className="stat-card-label">Titles tracked</div>
          <div className="stat-card-value">{stats_Suyash.total}</div>
        </div>
        <div className="stat-card-suyash">
          <div className="stat-card-label">Completed</div>
          <div className="stat-card-value">{stats_Suyash.completed}</div>
        </div>
        <div className="stat-card-suyash">
          <div className="stat-card-label">Average rating</div>
          <div className="stat-card-value">{stats_Suyash.averageRating || '—'}</div>
        </div>
      </div>

      <div className="stats-two-column-24BCE2189">
        <section className="genre-spotlight-card-24BCE2189">
          <div className="spotlight-icon-24BCE2189">🎯</div>
          <div>
            <div className="genre-chart-title">Most Watched Genre</div>
            {stats_Suyash.mostWatchedGenre ? (
              <>
                <h3>{stats_Suyash.mostWatchedGenre.genre}</h3>
                <p>{stats_Suyash.mostWatchedGenre.count} title matches in your watchlist.</p>
              </>
            ) : (
              <p>Add titles to reveal your strongest genre pattern.</p>
            )}
          </div>
        </section>

        <section className="watchtime-chart-24BCE2189">
          <div className="genre-chart-title">Daily Watch Time</div>
          <div className="daily-bars-24BCE2189">
            {dailyWatchTime.map((day) => (
              <div key={day.key} className="daily-bar-item-24BCE2189">
                <div className="daily-bar-track-24BCE2189">
                  <div className="daily-bar-fill-24BCE2189" style={{ height: `${(day.minutes / maxDailyMinutes_24BCE2189) * 100}%` }} />
                </div>
                <span>{day.label}</span>
              </div>
            ))}
          </div>
        </section>
      </div>

      <div className="stats-two-column-24BCE2189">
        <section className="timeline-card-24BCE2189">
          <div className="genre-chart-title">Watch History Timeline</div>
          <div className="timeline-list-24BCE2189">
            {timelineItems_24BCE2189.length ? timelineItems_24BCE2189.map((item) => (
              <div key={item.movieId} className="timeline-item-24BCE2189">
                <div className="timeline-dot-24BCE2189" />
                <div>
                  <strong>{item.movie.title}</strong>
                  <p>{item.status.replaceAll('_', ' ')} • {formatShortDate_24BCE2189(item.addedAt)}</p>
                </div>
              </div>
            )) : <p className="empty-inline-24BCE2189">No watch history yet.</p>}
          </div>
        </section>

        <section className="timeline-card-24BCE2189">
          <div className="genre-chart-title">Recent Sync Activity</div>
          <div className="timeline-list-24BCE2189">
            {syncFeed.length ? syncFeed.slice(0, 5).map((entry) => (
              <div key={entry.id} className="timeline-item-24BCE2189">
                <div className="timeline-dot-24BCE2189 pulse-24BCE2189" />
                <div>
                  <strong>{entry.text}</strong>
                  <p>{formatShortDate_24BCE2189(entry.date)}</p>
                </div>
              </div>
            )) : <p className="empty-inline-24BCE2189">Connect a device to start sync activity.</p>}
          </div>
        </section>
      </div>
    </div>
  );
}

export default StatsPage_Suyash_24BCE2189;
