/* ============================================
   WATCHFLIX - Main App Component (App.js)
   Developer: Suyash | RegNo: 24BCE2189
   Course: BCSE203E - Web Programming
   ============================================ */

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import './App.css';

import movieDatabase_24BCE2189 from './data/movieDatabase_24BCE2189';
import NavbarSuyash24BCE2189 from './components/Navbar_Suyash_24BCE2189';
import BrowsePageSuyash24BCE2189 from './components/BrowsePage_Suyash_24BCE2189';
import WatchlistPageSuyash24BCE2189 from './components/WatchlistPage_Suyash_24BCE2189';
import StatsPageSuyash24BCE2189 from './components/StatsPage_Suyash_24BCE2189';
import MovieModalSuyash24BCE2189 from './components/MovieModal_Suyash_24BCE2189';
import ToastSuyash24BCE2189 from './components/Toast_Suyash_24BCE2189';
import LoginPageSuyash24BCE2189 from './components/LoginPage_Suyash_24BCE2189';
import StreamingSyncSuyash24BCE2189 from './components/StreamingSync_Suyash_24BCE2189';
import RewardsPageSuyash24BCE2189 from './components/RewardsPage_Suyash_24BCE2189';
import {
  PLATFORM_CONFIG_24BCE2189,
  REWARD_STORE_24BCE2189,
  formatMinutes_24BCE2189,
  getMoviePlatforms_24BCE2189,
  getPlatformMatches_24BCE2189,
  getTotalEpisodes_24BCE2189
} from './utils/helpers_24BCE2189';

const PORTFOLIO_URL_SUYASH = process.env.PUBLIC_URL + '/portfolio.html';
const LAST_7_DAYS_24BCE2189 = Array.from({ length: 7 }, (_, index) => {
  const date = new Date();
  date.setDate(date.getDate() - (6 - index));
  return {
    key: date.toISOString().slice(0, 10),
    label: date.toLocaleDateString('en-IN', { weekday: 'short' }),
    minutes: 0
  };
});

function App_Suyash_24BCE2189() {
  const [currentPage_Suyash, setCurrentPage_Suyash] = useState('browse');
  const [selectedMovie_24BCE2189, setSelectedMovie_24BCE2189] = useState(null);
  const [watchlist_Suyash, setWatchlist_Suyash] = useState([]);
  const [ratings_24BCE2189, setRatings_24BCE2189] = useState({});
  const [toast_Suyash, setToast_Suyash] = useState(null);
  const [isPremiumUser_24BCE2189, setIsPremiumUser_24BCE2189] = useState(false);
  const [loggedInUser_Suyash, setLoggedInUser_Suyash] = useState(null);
  const [theme_Suyash_24BCE2189, setTheme_Suyash_24BCE2189] = useState('dark');
  const [connectedPlatforms_24BCE2189, setConnectedPlatforms_24BCE2189] = useState(() =>
    PLATFORM_CONFIG_24BCE2189.reduce((accumulator, platform) => ({ ...accumulator, [platform.key]: false }), {})
  );
  const [syncFeed_24BCE2189, setSyncFeed_24BCE2189] = useState([]);
  const [watchTime_24BCE2189, setWatchTime_24BCE2189] = useState({});
  const [dailyWatchTime_24BCE2189, setDailyWatchTime_24BCE2189] = useState(LAST_7_DAYS_24BCE2189);
  const [reviews_24BCE2189, setReviews_24BCE2189] = useState({});
  const [watchCoins_Suyash, setWatchCoins_Suyash] = useState(120);
  const [coinHistory_24BCE2189, setCoinHistory_24BCE2189] = useState([]);
  const [redeemedRewards_24BCE2189, setRedeemedRewards_24BCE2189] = useState([]);
  const [claimedDailyReward_24BCE2189, setClaimedDailyReward_24BCE2189] = useState(false);
  const [dailyStreak_24BCE2189, setDailyStreak_24BCE2189] = useState(3);
  const [notificationCount_24BCE2189, setNotificationCount_24BCE2189] = useState(3);
  const [pageTransitionKey_24BCE2189, setPageTransitionKey_24BCE2189] = useState(0);
  const [celebrationReward_24BCE2189, setCelebrationReward_24BCE2189] = useState(null);
  const [watchHoursRewarded_24BCE2189, setWatchHoursRewarded_24BCE2189] = useState(0);
  const previousStatusesRef_24BCE2189 = useRef({});

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme_Suyash_24BCE2189);
  }, [theme_Suyash_24BCE2189]);

  useEffect(() => {
    console.log('=== WatchFlix App Initialized ===');
    console.log('Developer: Suyash | RegNo: 24BCE2189');
    console.log('Features: Browse, Watchlist, Stats, Rewards, Device Sync');
    console.log('================================');
  }, []);

  useEffect(() => {
    setPageTransitionKey_24BCE2189((previous) => previous + 1);
  }, [currentPage_Suyash]);

  useEffect(() => {
    if (!celebrationReward_24BCE2189) {
      return undefined;
    }
    const timeout = window.setTimeout(() => setCelebrationReward_24BCE2189(null), 2200);
    return () => window.clearTimeout(timeout);
  }, [celebrationReward_24BCE2189]);

  const showToast_24BCE2189 = useCallback((message, variant = 'success') => {
    setToast_Suyash({ message, variant });
  }, []);

  const awardCoins_24BCE2189 = useCallback((action, coins, extra = {}) => {
    const entry = {
      action,
      coins,
      date: new Date().toISOString(),
      ...extra
    };
    setWatchCoins_Suyash((previous) => previous + coins);
    setCoinHistory_24BCE2189((previous) => [entry, ...previous].slice(0, 25));
  }, []);

  const handleLogin_24BCE2189 = useCallback((user) => {
    setLoggedInUser_Suyash(user);
    setIsPremiumUser_24BCE2189(user.plan === 'premium');
    setClaimedDailyReward_24BCE2189(false);
    showToast_24BCE2189(`Welcome, ${user.displayName}`);
  }, [showToast_24BCE2189]);

  const handleLogout_Suyash = useCallback(() => {
    setLoggedInUser_Suyash(null);
    setIsPremiumUser_24BCE2189(false);
    setWatchlist_Suyash([]);
    setRatings_24BCE2189({});
    setConnectedPlatforms_24BCE2189(PLATFORM_CONFIG_24BCE2189.reduce((accumulator, platform) => ({ ...accumulator, [platform.key]: false }), {}));
    setSyncFeed_24BCE2189([]);
    setWatchTime_24BCE2189({});
    setDailyWatchTime_24BCE2189(LAST_7_DAYS_24BCE2189);
    setReviews_24BCE2189({});
    setClaimedDailyReward_24BCE2189(false);
    setWatchHoursRewarded_24BCE2189(0);
    previousStatusesRef_24BCE2189.current = {};
    setCurrentPage_Suyash('browse');
  }, []);

  const togglePremium_Suyash = useCallback(() => {
    setIsPremiumUser_24BCE2189((previous) => {
      const nextValue = !previous;
      if (nextValue) {
        awardCoins_24BCE2189('Activated premium plan', 40);
      }
      showToast_24BCE2189(nextValue ? 'Premium activated' : 'Switched to free plan');
      return nextValue;
    });
  }, [awardCoins_24BCE2189, showToast_24BCE2189]);

  const updateWatchProgress_24BCE2189 = useCallback((movie, currentProgress) => {
    if (movie.type === 'anime') {
      const totalEpisodes = getTotalEpisodes_24BCE2189(movie);
      const nextEpisodes = Math.min(totalEpisodes, currentProgress + 1);
      return {
        progressCurrent: nextEpisodes,
        progressTotal: totalEpisodes,
        progressPercent: Math.round((nextEpisodes / totalEpisodes) * 100)
      };
    }

    const nextPercent = Math.min(100, currentProgress + 20);
    return {
      progressCurrent: nextPercent,
      progressTotal: 100,
      progressPercent: nextPercent
    };
  }, []);

  const toggleWatchlist_Suyash = useCallback((movie) => {
    if (movie.premium && !isPremiumUser_24BCE2189) {
      showToast_24BCE2189('Upgrade to Premium to add this title', 'warning');
      return;
    }

    setWatchlist_Suyash((previous) => {
      const existingEntry = previous.find((item) => item.movieId === movie.id);
      if (existingEntry) {
        showToast_24BCE2189(`Removed "${movie.title}" from watchlist`);
        return previous.filter((item) => item.movieId !== movie.id);
      }

      const progressTotal = movie.type === 'anime' ? getTotalEpisodes_24BCE2189(movie) : 100;
      awardCoins_24BCE2189(`Added ${movie.title} to watchlist`, 10, { movieId: movie.id });
      showToast_24BCE2189(`Added "${movie.title}" to watchlist`);
      return [
        ...previous,
        {
          movieId: movie.id,
          status: 'plan_to_watch',
          addedAt: new Date().toISOString(),
          progressCurrent: 0,
          progressTotal,
          progressPercent: 0
        }
      ];
    });
  }, [awardCoins_24BCE2189, isPremiumUser_24BCE2189, showToast_24BCE2189]);

  const updateStatus_Suyash_24BCE2189 = useCallback((movieId, status) => {
    setWatchlist_Suyash((previous) => previous.map((item) => {
      if (item.movieId !== movieId) {
        return item;
      }

      const progressPercent = status === 'completed' ? 100 : item.progressPercent;
      const progressCurrent = status === 'completed' ? item.progressTotal : item.progressCurrent;
      return { ...item, status, progressPercent, progressCurrent };
    }));
    showToast_24BCE2189('Status updated');
  }, [showToast_24BCE2189]);

  const updateProgress_Suyash_24BCE2189 = useCallback((movieId, direction) => {
    const movie = movieDatabase_24BCE2189.find((entry) => entry.id === movieId);
    if (!movie) {
      return;
    }

    setWatchlist_Suyash((previous) => previous.map((item) => {
      if (item.movieId !== movieId) {
        return item;
      }

      if (direction === 'down') {
        const decrement = movie.type === 'anime' ? 1 : 10;
        const progressCurrent = Math.max(0, item.progressCurrent - decrement);
        const progressPercent = movie.type === 'anime'
          ? Math.round((progressCurrent / item.progressTotal) * 100)
          : progressCurrent;
        return { ...item, progressCurrent, progressPercent };
      }

      const updatedProgress = updateWatchProgress_24BCE2189(movie, item.progressCurrent);
      const nextStatus = updatedProgress.progressPercent >= 100 ? 'completed' : 'watching';
      return { ...item, ...updatedProgress, status: nextStatus };
    }));
  }, [updateWatchProgress_24BCE2189]);

  const moveWatchlistItem_24BCE2189 = useCallback((movieId, direction) => {
    setWatchlist_Suyash((previous) => {
      const index = previous.findIndex((item) => item.movieId === movieId);
      if (index === -1) {
        return previous;
      }
      const targetIndex = direction === 'up' ? index - 1 : index + 1;
      if (targetIndex < 0 || targetIndex >= previous.length) {
        return previous;
      }
      const next = [...previous];
      [next[index], next[targetIndex]] = [next[targetIndex], next[index]];
      return next;
    });
  }, []);

  const removeFromWatchlist_24BCE2189 = useCallback((movieId) => {
    setWatchlist_Suyash((previous) => previous.filter((item) => item.movieId !== movieId));
    showToast_24BCE2189('Removed from watchlist');
  }, [showToast_24BCE2189]);

  const rateMovie_Suyash = useCallback((movieId, rating) => {
    setRatings_24BCE2189((previous) => {
      const isFirstRating = !previous[movieId];
      if (isFirstRating) {
        awardCoins_24BCE2189('Rated a title', 15, { movieId });
      }
      return { ...previous, [movieId]: rating };
    });
    showToast_24BCE2189(`Rated ${rating} star${rating > 1 ? 's' : ''}`);
  }, [awardCoins_24BCE2189, showToast_24BCE2189]);

  const updateReview_24BCE2189 = useCallback((movieId, value) => {
    setReviews_24BCE2189((previous) => ({ ...previous, [movieId]: value }));
  }, []);

  const toggleTheme_24BCE2189 = useCallback(() => {
    setTheme_Suyash_24BCE2189((previous) => previous === 'dark' ? 'light' : 'dark');
  }, []);

  const claimDailyReward_24BCE2189 = useCallback(() => {
    if (claimedDailyReward_24BCE2189) {
      showToast_24BCE2189('Daily reward already claimed today', 'info');
      return;
    }
    const nextStreak = dailyStreak_24BCE2189 + 1;
    setClaimedDailyReward_24BCE2189(true);
    setDailyStreak_24BCE2189(nextStreak);
    awardCoins_24BCE2189('Claimed daily reward', 5);
    showToast_24BCE2189(`Daily reward claimed. Streak: ${nextStreak} days`);
  }, [awardCoins_24BCE2189, claimedDailyReward_24BCE2189, dailyStreak_24BCE2189, showToast_24BCE2189]);

  const toggleDeviceConnection_24BCE2189 = useCallback((platformKey) => {
    setConnectedPlatforms_24BCE2189((previous) => {
      const nextConnected = !previous[platformKey];
      const nextState = { ...previous, [platformKey]: nextConnected };
      const platform = PLATFORM_CONFIG_24BCE2189.find((entry) => entry.key === platformKey);
      if (nextConnected && platform) {
        awardCoins_24BCE2189(`Connected ${platform.name}`, 50, { platform: platformKey });
        showToast_24BCE2189(`${platform.name} connected`);
        setNotificationCount_24BCE2189((count) => count + 1);
      } else if (platform) {
        showToast_24BCE2189(`${platform.name} disconnected`, 'info');
      }
      return nextState;
    });
  }, [awardCoins_24BCE2189, showToast_24BCE2189]);

  useEffect(() => {
    const activePlatforms = Object.entries(connectedPlatforms_24BCE2189)
      .filter(([, value]) => value)
      .map(([key]) => key);

    if (activePlatforms.length === 0) {
      return undefined;
    }

    const interval = window.setInterval(() => {
      const platformKey = activePlatforms[Math.floor(Math.random() * activePlatforms.length)];
      const matchingMovies = getPlatformMatches_24BCE2189(platformKey, movieDatabase_24BCE2189);
      if (matchingMovies.length === 0) {
        return;
      }

      const movie = matchingMovies[Math.floor(Math.random() * matchingMovies.length)];
      const platform = PLATFORM_CONFIG_24BCE2189.find((entry) => entry.key === platformKey);
      const increment = movie.type === 'anime' ? 24 : 15 + Math.floor(Math.random() * 31);
      const watchlistEntry = watchlist_Suyash.find((item) => item.movieId === movie.id);
      const projectedProgress = watchlistEntry
        ? updateWatchProgress_24BCE2189(movie, watchlistEntry.progressCurrent)
        : null;
      const episodeNumber = projectedProgress?.progressCurrent || 1;
      const activityText = movie.type === 'anime'
        ? `${platform.name} synced: ${movie.title} Episode ${episodeNumber} completed`
        : `${platform.name} synced: You watched ${increment} min of ${movie.title}`;

      setSyncFeed_24BCE2189((previous) => [
        {
          id: `${Date.now()}-${movie.id}`,
          platformKey,
          text: activityText,
          date: new Date().toISOString()
        },
        ...previous
      ].slice(0, 12));

      setNotificationCount_24BCE2189((count) => count + 1);
      setWatchTime_24BCE2189((previous) => ({ ...previous, [movie.id]: (previous[movie.id] || 0) + increment }));
      setDailyWatchTime_24BCE2189((previous) => previous.map((day, index) => (
        index === previous.length - 1 ? { ...day, minutes: day.minutes + increment } : day
      )));

      setWatchlist_Suyash((previous) => previous.map((item) => {
        if (item.movieId !== movie.id) {
          return item;
        }
        const nextProgress = updateWatchProgress_24BCE2189(movie, item.progressCurrent);
        return {
          ...item,
          ...nextProgress,
          status: nextProgress.progressPercent >= 100 ? 'completed' : 'watching'
        };
      }));

    }, 4500);

    return () => window.clearInterval(interval);
  }, [awardCoins_24BCE2189, connectedPlatforms_24BCE2189, updateWatchProgress_24BCE2189, watchlist_Suyash]);

  const markNotificationsRead_24BCE2189 = useCallback(() => {
    setNotificationCount_24BCE2189(0);
  }, []);

  const shareMovie_24BCE2189 = useCallback(async (movie, mode = 'copy') => {
    const text = `WatchFlix pick: ${movie.title} (${movie.year}) - ${movie.description}`;
    const shareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}`;

    if (mode === 'twitter') {
      window.open(shareUrl, '_blank', 'noopener,noreferrer');
      showToast_24BCE2189('Opened Twitter share');
      return;
    }

    try {
      await navigator.clipboard.writeText(text);
      showToast_24BCE2189('Movie link copied');
    } catch (error) {
      showToast_24BCE2189('Clipboard unavailable on this browser', 'warning');
    }
  }, [showToast_24BCE2189]);

  const redeemReward_24BCE2189 = useCallback((rewardId) => {
    const reward = REWARD_STORE_24BCE2189.find((entry) => entry.id === rewardId);
    if (!reward) {
      return;
    }
    if (watchCoins_Suyash < reward.cost) {
      showToast_24BCE2189(`Need ${reward.cost - watchCoins_Suyash} more coins`, 'warning');
      return;
    }

    setWatchCoins_Suyash((previous) => previous - reward.cost);
    setCoinHistory_24BCE2189((previous) => [
      { action: `Redeemed ${reward.name}`, coins: -reward.cost, date: new Date().toISOString() },
      ...previous
    ]);
    setRedeemedRewards_24BCE2189((previous) => [
      { ...reward, redeemedAt: new Date().toISOString() },
      ...previous
    ]);
    if (reward.id === 'premium-month') {
      setIsPremiumUser_24BCE2189(true);
    }
    setCelebrationReward_24BCE2189(reward.name);
    showToast_24BCE2189(`${reward.name} redeemed`);
  }, [showToast_24BCE2189, watchCoins_Suyash]);

  const totalWatchTimeMinutes_24BCE2189 = useMemo(
    () => Object.values(watchTime_24BCE2189).reduce((sum, value) => sum + value, 0),
    [watchTime_24BCE2189]
  );

  useEffect(() => {
    const previousStatuses = previousStatusesRef_24BCE2189.current;

    watchlist_Suyash.forEach((item) => {
      const previousStatus = previousStatuses[item.movieId];
      if (item.status === 'completed' && previousStatus !== 'completed') {
        const movie = movieDatabase_24BCE2189.find((entry) => entry.id === item.movieId);
        if (movie) {
          awardCoins_24BCE2189(`Completed ${movie.title}`, 25, { movieId: item.movieId });
        }
      }
    });

    previousStatusesRef_24BCE2189.current = watchlist_Suyash.reduce((accumulator, item) => {
      accumulator[item.movieId] = item.status;
      return accumulator;
    }, {});
  }, [awardCoins_24BCE2189, watchlist_Suyash]);

  useEffect(() => {
    const earnedHours = Math.floor(totalWatchTimeMinutes_24BCE2189 / 60);
    if (earnedHours <= watchHoursRewarded_24BCE2189) {
      return;
    }

    const newHours = earnedHours - watchHoursRewarded_24BCE2189;
    setWatchHoursRewarded_24BCE2189(earnedHours);
    awardCoins_24BCE2189(`Watched ${newHours} hour${newHours > 1 ? 's' : ''}`, newHours * 20);
    showToast_24BCE2189(`+${newHours * 20} WatchCoins for watch time`);
  }, [awardCoins_24BCE2189, showToast_24BCE2189, totalWatchTimeMinutes_24BCE2189, watchHoursRewarded_24BCE2189]);

  const handlePlanAction_24BCE2189 = useCallback((planName) => {
    if (planName === 'Premium') {
      togglePremium_Suyash();
      return;
    }
    showToast_24BCE2189(`${planName} preview only in this demo`, 'info');
  }, [showToast_24BCE2189, togglePremium_Suyash]);

  const unlockedAchievements_24BCE2189 = useMemo(() => {
    const completedCount = watchlist_Suyash.filter((item) => item.status === 'completed').length;
    const connectedCount = Object.values(connectedPlatforms_24BCE2189).filter(Boolean).length;
    const watchedGenres = new Set(
      watchlist_Suyash
        .map((item) => movieDatabase_24BCE2189.find((movie) => movie.id === item.movieId))
        .filter(Boolean)
        .flatMap((movie) => movie.genre)
    );
    return {
      firstWatch: watchlist_Suyash.length >= 1,
      bingeWatcher: completedCount >= 5,
      critic: Object.keys(ratings_24BCE2189).length >= 10,
      premiumMember: isPremiumUser_24BCE2189,
      connected: connectedCount >= 3,
      streakMaster: dailyStreak_24BCE2189 >= 7,
      genreExplorer: watchedGenres.size >= 5,
      completionist: watchlist_Suyash.length > 0 && completedCount === watchlist_Suyash.length
    };
  }, [connectedPlatforms_24BCE2189, dailyStreak_24BCE2189, isPremiumUser_24BCE2189, ratings_24BCE2189, watchlist_Suyash]);

  const watchedGenreCount_24BCE2189 = useMemo(() => (
    new Set(
      watchlist_Suyash
        .map((item) => movieDatabase_24BCE2189.find((movie) => movie.id === item.movieId))
        .filter(Boolean)
        .flatMap((movie) => movie.genre)
    ).size
  ), [watchlist_Suyash]);

  const selectedMovieWatchTime_24BCE2189 = selectedMovie_24BCE2189 ? (watchTime_24BCE2189[selectedMovie_24BCE2189.id] || 0) : 0;
  const selectedMovieReview_24BCE2189 = selectedMovie_24BCE2189 ? (reviews_24BCE2189[selectedMovie_24BCE2189.id] || '') : '';
  const isInWatchlist_24BCE2189 = selectedMovie_24BCE2189
    ? watchlist_Suyash.some((item) => item.movieId === selectedMovie_24BCE2189.id)
    : false;

  const selectedMoviePlatforms_24BCE2189 = selectedMovie_24BCE2189
    ? getMoviePlatforms_24BCE2189(selectedMovie_24BCE2189)
    : [];

  const renderCurrentPage_24BCE2189 = () => {
    if (currentPage_Suyash === 'watchlist') {
      return (
        <WatchlistPageSuyash24BCE2189
          watchlist={watchlist_Suyash}
          onRemove={removeFromWatchlist_24BCE2189}
          onStatusChange={updateStatus_Suyash_24BCE2189}
          onSelect={setSelectedMovie_24BCE2189}
          ratings={ratings_24BCE2189}
          watchTime={watchTime_24BCE2189}
          reviews={reviews_24BCE2189}
          onMoveItem={moveWatchlistItem_24BCE2189}
          onAdjustProgress={updateProgress_Suyash_24BCE2189}
        />
      );
    }

    if (currentPage_Suyash === 'stats') {
      return (
        <StatsPageSuyash24BCE2189
          watchlist={watchlist_Suyash}
          ratings={ratings_24BCE2189}
          watchTime={watchTime_24BCE2189}
          totalWatchTimeLabel={formatMinutes_24BCE2189(totalWatchTimeMinutes_24BCE2189)}
          dailyWatchTime={dailyWatchTime_24BCE2189}
          syncFeed={syncFeed_24BCE2189}
        />
      );
    }

    if (currentPage_Suyash === 'devices') {
      return (
        <StreamingSyncSuyash24BCE2189
          connectedPlatforms={connectedPlatforms_24BCE2189}
          onToggleDevice={toggleDeviceConnection_24BCE2189}
          syncFeed={syncFeed_24BCE2189}
          watchTime={watchTime_24BCE2189}
        />
      );
    }

    if (currentPage_Suyash === 'rewards') {
      return (
        <RewardsPageSuyash24BCE2189
          watchCoins={watchCoins_Suyash}
          coinHistory={coinHistory_24BCE2189}
          onClaimDailyReward={claimDailyReward_24BCE2189}
          claimedDailyReward={claimedDailyReward_24BCE2189}
          redeemedRewards={redeemedRewards_24BCE2189}
          onRedeemReward={redeemReward_24BCE2189}
          unlockedAchievements={unlockedAchievements_24BCE2189}
          watchlist={watchlist_Suyash}
          ratings={ratings_24BCE2189}
          dailyStreak={dailyStreak_24BCE2189}
          connectedPlatforms={connectedPlatforms_24BCE2189}
          isPremiumUser={isPremiumUser_24BCE2189}
          onPlanAction={handlePlanAction_24BCE2189}
          watchedGenreCount={watchedGenreCount_24BCE2189}
        />
      );
    }

    return (
      <BrowsePageSuyash24BCE2189
        onSelect={setSelectedMovie_24BCE2189}
        watchlist={watchlist_Suyash}
        onToggleWatchlist={toggleWatchlist_Suyash}
        ratings={ratings_24BCE2189}
        isPremiumUser={isPremiumUser_24BCE2189}
        onTogglePremium={togglePremium_Suyash}
        onRate={rateMovie_Suyash}
        onShare={shareMovie_24BCE2189}
      />
    );
  };

  if (!loggedInUser_Suyash) {
    return <LoginPageSuyash24BCE2189 onLogin={handleLogin_24BCE2189} />;
  }

  return (
    <div className="app-shell-24BCE2189">
      <NavbarSuyash24BCE2189
        currentPage={currentPage_Suyash}
        setCurrentPage={setCurrentPage_Suyash}
        watchlistCount={watchlist_Suyash.length}
        user={loggedInUser_Suyash}
        onLogout={handleLogout_Suyash}
        theme={theme_Suyash_24BCE2189}
        onToggleTheme={toggleTheme_24BCE2189}
        watchCoins={watchCoins_Suyash}
        notificationCount={notificationCount_24BCE2189}
        onOpenNotifications={markNotificationsRead_24BCE2189}
      />

      <main className="main-content-24BCE2189">
        <div key={pageTransitionKey_24BCE2189} className="page-transition-shell-24BCE2189">
          {renderCurrentPage_24BCE2189()}
        </div>
      </main>

      <MovieModalSuyash24BCE2189
        movie={selectedMovie_24BCE2189}
        onClose={() => setSelectedMovie_24BCE2189(null)}
        onToggleWatchlist={toggleWatchlist_Suyash}
        isInWatchlist={isInWatchlist_24BCE2189}
        userRating={selectedMovie_24BCE2189 ? ratings_24BCE2189[selectedMovie_24BCE2189.id] : null}
        onRate={rateMovie_Suyash}
        isPremiumUser={isPremiumUser_24BCE2189}
        onShare={shareMovie_24BCE2189}
        review={selectedMovieReview_24BCE2189}
        onReviewChange={updateReview_24BCE2189}
        watchTimeMinutes={selectedMovieWatchTime_24BCE2189}
        connectedPlatforms={selectedMoviePlatforms_24BCE2189}
      />

      <footer className="footer-suyash-24BCE2189">
        <p className="footer-text">
          Built by <strong>Suyash</strong> • <a href={PORTFOLIO_URL_SUYASH} target="_blank" rel="noopener noreferrer">View Portfolio</a>
        </p>
        <p className="footer-reg">24BCE2189 | BCSE203E Web Programming | Winter 2025-26</p>
      </footer>

      {celebrationReward_24BCE2189 && (
        <div className="confetti-layer-24BCE2189" aria-hidden="true">
          {Array.from({ length: 16 }).map((_, index) => (
            <span
              key={`${celebrationReward_24BCE2189}-${index}`}
              className="confetti-bit-24BCE2189"
              style={{ left: `${6 + index * 6}%`, animationDelay: `${index * 0.05}s` }}
            />
          ))}
        </div>
      )}

      {toast_Suyash && (
        <ToastSuyash24BCE2189
          message={toast_Suyash.message}
          variant={toast_Suyash.variant}
          onClose={() => setToast_Suyash(null)}
        />
      )}
    </div>
  );
}

export default App_Suyash_24BCE2189;
