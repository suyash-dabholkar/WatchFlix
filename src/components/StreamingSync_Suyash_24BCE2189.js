/* StreamingSync Component - Suyash | 24BCE2189 */
import React from 'react';
import movieDatabase_24BCE2189 from '../data/movieDatabase_24BCE2189';
import { PLATFORM_CONFIG_24BCE2189, formatMinutes_24BCE2189, getPlatformMatches_24BCE2189 } from '../utils/helpers_24BCE2189';

function StreamingSync_Suyash_24BCE2189({ connectedPlatforms, onToggleDevice, syncFeed, watchTime }) {
  return (
    <div className="devices-page-24BCE2189">
      <div className="page-header-24BCE2189">
        <h1 className="stats-title">Devices</h1>
        <p className="stats-subtitle-24BCE2189">Simulated platform sync for streaming progress and watch time.</p>
      </div>

      <section className="devices-grid-24BCE2189">
        {PLATFORM_CONFIG_24BCE2189.map((platform) => {
          const connected = connectedPlatforms[platform.key];
          const matches = getPlatformMatches_24BCE2189(platform.key, movieDatabase_24BCE2189);
          return (
            <article key={platform.key} className="device-card-24BCE2189">
              <div className="device-card-top-24BCE2189">
                <div className="device-logo-24BCE2189" style={{ '--device-accent': platform.color }}>{platform.icon}</div>
                <div>
                  <h3>{platform.name}</h3>
                  <p>{connected ? 'Connected' : 'Not Connected'}</p>
                </div>
                <div className={`device-status-dot-24BCE2189 ${connected ? 'connected' : ''}`} />
              </div>
              <p className="device-match-copy-24BCE2189">{matches.length} matching titles detected.</p>
              <div className="device-match-tags-24BCE2189">
                {matches.slice(0, 4).map((movie) => (
                  <span key={movie.id} className="movie-tag-24BCE2189">{movie.title}</span>
                ))}
              </div>
              <label className="remember-switch-24BCE2189 device-switch-24BCE2189">
                <input type="checkbox" checked={connected} onChange={() => onToggleDevice(platform.key)} />
                <span className="remember-slider-24BCE2189" />
                <span>{connected ? 'Disconnect' : 'Connect'}</span>
              </label>
            </article>
          );
        })}
      </section>

      <div className="stats-two-column-24BCE2189">
        <section className="timeline-card-24BCE2189">
          <div className="genre-chart-title">Sync Activity Feed</div>
          <div className="sync-feed-list-24BCE2189">
            {syncFeed.length ? syncFeed.map((entry) => (
              <div key={entry.id} className="sync-feed-item-24BCE2189">
                <div className="timeline-dot-24BCE2189 pulse-24BCE2189" />
                <div>
                  <strong>{entry.text}</strong>
                  <p>{new Date(entry.date).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}</p>
                </div>
              </div>
            )) : <p className="empty-inline-24BCE2189">Connect a platform to start generating sync events.</p>}
          </div>
        </section>

        <section className="timeline-card-24BCE2189">
          <div className="genre-chart-title">Watch Time Tracker</div>
          <div className="device-watchtime-list-24BCE2189">
            {Object.entries(watchTime).length ? Object.entries(watchTime)
              .sort(([, a], [, b]) => b - a)
              .slice(0, 8)
              .map(([movieId, minutes]) => {
                const movie = movieDatabase_24BCE2189.find((entry) => entry.id === Number(movieId));
                if (!movie) {
                  return null;
                }
                return (
                  <div key={movieId} className="device-watchtime-item-24BCE2189">
                    <span>{movie.title}</span>
                    <strong>{formatMinutes_24BCE2189(minutes)}</strong>
                  </div>
                );
              }) : <p className="empty-inline-24BCE2189">No synced watch time yet.</p>}
          </div>
        </section>
      </div>
    </div>
  );
}

export default StreamingSync_Suyash_24BCE2189;
