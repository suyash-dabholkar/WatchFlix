/* Rewards Page - Suyash | 24BCE2189 */
import React from 'react';
import { REWARD_STORE_24BCE2189, formatShortDate_24BCE2189 } from '../utils/helpers_24BCE2189';

const ACHIEVEMENTS_24BCE2189 = [
  { key: 'firstWatch', icon: 'First', fallback: '1', name: 'First Watch', description: 'Add first movie to watchlist', progress: (watchlist) => Math.min(1, watchlist.length), total: 1 },
  { key: 'bingeWatcher', icon: 'Binge', fallback: '5', name: 'Binge Watcher', description: 'Complete 5 movies', progress: (watchlist) => watchlist.filter((item) => item.status === 'completed').length, total: 5 },
  { key: 'critic', icon: 'Critic', fallback: '10', name: 'Critic', description: 'Rate 10 movies', progress: (_, ratings) => Object.keys(ratings).length, total: 10 },
  { key: 'premiumMember', icon: 'Premium', fallback: 'P', name: 'Premium Member', description: 'Activate premium', progress: (_, __, ___, isPremiumUser) => (isPremiumUser ? 1 : 0), total: 1 },
  { key: 'connected', icon: 'Device', fallback: '3', name: 'Connected', description: 'Link 3 streaming devices', progress: (_, __, connectedPlatforms) => Object.values(connectedPlatforms).filter(Boolean).length, total: 3 },
  { key: 'streakMaster', icon: 'Streak', fallback: '7', name: 'Streak Master', description: '7-day login streak', progress: (_, __, ___, ____, dailyStreak) => dailyStreak, total: 7 },
  { key: 'genreExplorer', icon: 'Genres', fallback: '5', name: 'Genre Explorer', description: 'Watch movies from 5+ genres', progress: (_, __, ___, ____, _____, watchedGenreCount) => watchedGenreCount, total: 5 },
  { key: 'completionist', icon: 'Complete', fallback: 'All', name: 'Completionist', description: 'Complete all movies in watchlist', progress: (watchlist) => watchlist.filter((item) => item.status === 'completed').length, total: 1 }
];

function RewardsPage_Suyash_24BCE2189({
  watchCoins,
  coinHistory,
  onClaimDailyReward,
  claimedDailyReward,
  redeemedRewards,
  onRedeemReward,
  unlockedAchievements,
  watchlist,
  ratings,
  dailyStreak,
  connectedPlatforms,
  isPremiumUser,
  onPlanAction,
  watchedGenreCount
}) {
  return (
    <div className="rewards-page-24BCE2189">
      <div className="rewards-header-24BCE2189">
        <div>
          <h1 className="stats-title">Rewards</h1>
          <p className="stats-subtitle-24BCE2189">Earn WatchCoins, redeem perks, and track your milestones.</p>
        </div>
        <div className="total-watchtime-card-24BCE2189">
          <span>WatchCoins Balance</span>
          <strong>Coins {watchCoins}</strong>
        </div>
      </div>

      <div className="coin-history-card-24BCE2189">
        <div className="reward-card-header-24BCE2189">
          <div>
            <div className="genre-chart-title">Daily Reward</div>
            <p className="stats-subtitle-24BCE2189">Current streak: {dailyStreak} days</p>
          </div>
          <button className={`reward-button-24BCE2189 ${claimedDailyReward ? 'disabled' : 'active'}`} onClick={onClaimDailyReward}>
            {claimedDailyReward ? 'Claimed Today' : 'Claim Daily Reward'}
          </button>
        </div>
      </div>

      <div className="rewards-grid-24BCE2189">
        {REWARD_STORE_24BCE2189.map((reward) => {
          const affordable = watchCoins >= reward.cost;
          return (
            <article key={reward.id} className="reward-card-24BCE2189">
              <div className="reward-card-header-24BCE2189">
                <span style={{ fontSize: '1.8rem' }}>{reward.icon}</span>
                <strong>{reward.cost} coins</strong>
              </div>
              <h3>{reward.name}</h3>
              <p className="stats-subtitle-24BCE2189">{reward.description}</p>
              <button className={`reward-button-24BCE2189 ${affordable ? 'active' : 'disabled'}`} onClick={() => onRedeemReward(reward.id)}>
                {affordable ? 'Redeem' : `Need ${reward.cost - watchCoins} more coins`}
              </button>
            </article>
          );
        })}
      </div>

      <div className="achievements-grid-24BCE2189">
        {ACHIEVEMENTS_24BCE2189.map((achievement) => {
          const current = achievement.progress(watchlist, ratings, connectedPlatforms, isPremiumUser, dailyStreak, watchedGenreCount);
          const total = achievement.key === 'completionist' ? Math.max(1, watchlist.length) : achievement.total;
          const progress = Math.min(100, Math.round((current / total) * 100));
          const unlocked = unlockedAchievements[achievement.key];

          return (
            <article key={achievement.key} className={`achievement-card-24BCE2189 ${unlocked ? 'unlocked' : 'locked'}`}>
              <div style={{ fontSize: '1.1rem', fontWeight: 700 }}>{unlocked ? achievement.icon : achievement.fallback}</div>
              <h3>{achievement.name}</h3>
              <p className="stats-subtitle-24BCE2189">{achievement.description}</p>
              <div className="achievement-progress-bar-24BCE2189">
                <div className="achievement-progress-fill-24BCE2189" style={{ '--progress': `${progress}%` }} />
              </div>
              <div className="reward-need-copy-24BCE2189">{Math.min(current, total)}/{total}</div>
            </article>
          );
        })}
      </div>

      <div className="subscription-grid-24BCE2189">
        {[
          { name: 'Free', price: 'Current', features: 'Basic browsing, 10 watchlist items, limited stats.', active: !isPremiumUser, action: 'Current Plan' },
          { name: 'Premium', price: 'Rs 199/mo or 500 WatchCoins', features: 'Unlimited watchlist, all genres, detailed stats, device sync.', active: isPremiumUser, action: isPremiumUser ? 'Active' : 'Upgrade' },
          { name: 'Ultimate', price: 'Rs 499/mo or 1200 WatchCoins', features: 'Everything + early access, custom themes, priority recommendations, no ads.', active: false, action: 'Preview' }
        ].map((plan) => (
          <article key={plan.name} className={`subscription-card-24BCE2189 ${plan.active ? 'active' : ''}`}>
            <div className="subscription-card-header-24BCE2189">
              <h3>{plan.name}</h3>
              <strong>{plan.price}</strong>
            </div>
            <p className="stats-subtitle-24BCE2189">{plan.features}</p>
            <button className={`plan-button-24BCE2189 ${plan.active ? 'active' : ''}`} onClick={() => !plan.active && onPlanAction(plan.name)}>
              {plan.action}
            </button>
          </article>
        ))}
      </div>

      <div className="stats-two-column-24BCE2189">
        <section className="coin-history-card-24BCE2189">
          <div className="genre-chart-title">Coin History</div>
          <div className="coin-history-list-24BCE2189">
            {coinHistory.length ? coinHistory.slice(0, 8).map((entry, index) => (
              <div key={`${entry.action}-${index}`} className="coin-history-item-24BCE2189">
                <strong>{entry.coins > 0 ? `+${entry.coins}` : entry.coins}</strong>
                <span>{entry.action}</span>
              </div>
            )) : <p className="stats-subtitle-24BCE2189">No coin history yet.</p>}
          </div>
        </section>

        <section className="coin-history-card-24BCE2189">
          <div className="genre-chart-title">Redeemed Rewards</div>
          <div className="redeemed-list-24BCE2189">
            {redeemedRewards.length ? redeemedRewards.map((reward) => (
              <div key={`${reward.id}-${reward.redeemedAt}`} className="redeemed-item-24BCE2189">
                <strong>Redeemed {reward.name}</strong>
                <span>{formatShortDate_24BCE2189(reward.redeemedAt)}</span>
              </div>
            )) : <p className="stats-subtitle-24BCE2189">Nothing redeemed yet.</p>}
          </div>
        </section>
      </div>
    </div>
  );
}

export default RewardsPage_Suyash_24BCE2189;
