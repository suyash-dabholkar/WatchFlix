/* ============================================
   Utility Functions - Suyash | 24BCE2189
   ============================================ */

export const PLATFORM_CONFIG_24BCE2189 = [
  { key: 'netflix', name: 'Netflix', icon: 'N', color: '#e50914' },
  { key: 'crunchyroll', name: 'Crunchyroll', icon: 'C', color: '#f47521' },
  { key: 'disney', name: 'Disney+', icon: 'D+', color: '#1b4cff' },
  { key: 'prime', name: 'Amazon Prime', icon: 'P', color: '#00a8e1' },
  { key: 'hulu', name: 'Hulu', icon: 'H', color: '#1ce783' },
  { key: 'apple', name: 'Apple TV+', icon: 'A', color: '#c7c7c7' }
];

const TITLE_PLATFORM_MAP_24BCE2189 = {
  Inception: ['netflix', 'prime'],
  'Attack on Titan': ['crunchyroll', 'hulu'],
  Interstellar: ['prime', 'netflix'],
  'Death Note': ['netflix', 'crunchyroll'],
  'The Dark Knight': ['netflix', 'prime'],
  'Demon Slayer': ['crunchyroll', 'hulu'],
  'Pulp Fiction': ['netflix'],
  'Spirited Away': ['netflix', 'apple'],
  'Fight Club': ['prime', 'hulu'],
  'Fullmetal Alchemist': ['crunchyroll', 'netflix'],
  'The Matrix': ['netflix', 'hulu'],
  'One Punch Man': ['crunchyroll', 'netflix'],
  Parasite: ['hulu', 'prime'],
  'Jujutsu Kaisen': ['crunchyroll'],
  Whiplash: ['prime', 'apple'],
  'Steins;Gate': ['crunchyroll'],
  'Shawshank Redemption': ['prime', 'netflix'],
  'Mob Psycho 100': ['crunchyroll'],
  Oppenheimer: ['prime', 'apple'],
  'Vinland Saga': ['prime', 'netflix'],
  'Your Name': ['netflix', 'apple'],
  'The Godfather': ['prime'],
  'Cowboy Bebop': ['netflix', 'hulu'],
  Dune: ['hulu', 'prime'],
  'Hunter x Hunter': ['crunchyroll', 'netflix'],
  'Blade Runner 2049': ['netflix', 'apple'],
  'Neon Genesis Evangelion': ['netflix'],
  'Django Unchained': ['prime'],
  'Spy x Family': ['crunchyroll', 'hulu'],
  'The Prestige': ['netflix', 'prime']
};

const ANIME_EPISODE_MAP_24BCE2189 = {
  'Attack on Titan': 25,
  'Death Note': 37,
  'Demon Slayer': 26,
  'Fullmetal Alchemist': 64,
  'One Punch Man': 12,
  'Jujutsu Kaisen': 24,
  'Steins;Gate': 24,
  'Mob Psycho 100': 12,
  'Vinland Saga': 24,
  'Your Name': 1,
  'Cowboy Bebop': 26,
  'Hunter x Hunter': 148,
  'Neon Genesis Evangelion': 26,
  'Spy x Family': 25
};

const TRAILER_MAP_24BCE2189 = {
  1: 'YoHD9XEInc0',
  2: 'MGRm4IzK1SQ',
  3: 'zSWdZVtXT7E',
  5: 'EXeTwQWrcwY',
  19: 'uYPbbksJxIg'
};

export const REWARD_STORE_24BCE2189 = [
  { id: 'premium-month', icon: '🎬', name: 'Free 1 Month Premium', cost: 500, description: 'Unlock a month of premium viewing features.' },
  { id: 'premium-movies', icon: '🍿', name: 'Unlock 5 Premium Movies', cost: 300, description: 'Temporarily unlock premium-only titles.' },
  { id: 'neon-theme', icon: '🎨', name: 'Exclusive Theme: Neon Cyber', cost: 200, description: 'Switch the interface to a vivid collector theme.' },
  { id: 'badge', icon: '🏆', name: 'Profile Badge: Movie Buff', cost: 150, description: 'Show off a permanent profile badge in the app.' },
  { id: 'analytics', icon: '📊', name: 'Detailed Analytics', cost: 250, description: 'Open deeper watch-time and genre insights.' },
  { id: 'mystery', icon: '🎁', name: 'Mystery Reward Box', cost: 100, description: 'Redeem a surprise cosmetic or bonus reward.' }
];

export function getGenres_Suyash_24BCE2189(movies) {
  const allGenres = new Set();
  movies.forEach((movie) => movie.genre.forEach((genre) => allGenres.add(genre)));
  return ['All', ...Array.from(allGenres).sort()];
}

export function filterMovies_Suyash(movies, searchTerm, genreFilter, typeFilter, sortBy, yearRange) {
  const filtered = movies.filter((movie) => {
    const matchesSearch = movie.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesGenre = genreFilter === 'All' || movie.genre.includes(genreFilter);
    const matchesType = typeFilter === 'all' || movie.type === typeFilter;
    const matchesYear = movie.year >= yearRange[0] && movie.year <= yearRange[1];
    return matchesSearch && matchesGenre && matchesType && matchesYear;
  });

  const sorted = [...filtered];
  sorted.sort((a, b) => {
    switch (sortBy) {
      case 'rating_desc':
        return b.rating - a.rating;
      case 'rating_asc':
        return a.rating - b.rating;
      case 'year_desc':
        return b.year - a.year;
      case 'year_asc':
        return a.year - b.year;
      case 'title_desc':
        return b.title.localeCompare(a.title);
      case 'title_asc':
      default:
        return a.title.localeCompare(b.title);
    }
  });

  return sorted;
}

export function getRecommendations_Suyash_24BCE2189(watchlist, ratings, allMovies) {
  const watchedIds = new Set(watchlist.map((item) => item.movieId));
  const genreScore = {};

  watchlist.forEach((item) => {
    const movie = allMovies.find((entry) => entry.id === item.movieId);
    const rating = ratings[item.movieId] || 3;
    if (!movie) {
      return;
    }
    movie.genre.forEach((genre) => {
      genreScore[genre] = (genreScore[genre] || 0) + rating;
    });
  });

  return allMovies
    .filter((movie) => !watchedIds.has(movie.id))
    .map((movie) => {
      const recScore = movie.genre.reduce((sum, genre) => sum + (genreScore[genre] || 0), 0) + movie.rating * 0.5;
      return { ...movie, recScore };
    })
    .sort((a, b) => b.recScore - a.recScore)
    .slice(0, 8);
}

export function getMoviePlatforms_24BCE2189(movie) {
  return TITLE_PLATFORM_MAP_24BCE2189[movie.title] || ['netflix'];
}

export function getPlatformMatches_24BCE2189(platformKey, movies) {
  return movies.filter((movie) => getMoviePlatforms_24BCE2189(movie).includes(platformKey));
}

export function getTotalEpisodes_24BCE2189(movie) {
  if (movie.type !== 'anime') {
    return 100;
  }
  return ANIME_EPISODE_MAP_24BCE2189[movie.title] || 24;
}

export function getTrailerId_24BCE2189(movieId) {
  return TRAILER_MAP_24BCE2189[movieId] || 'dQw4w9WgXcQ';
}

export function formatMinutes_24BCE2189(totalMinutes) {
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  return `${hours}h ${minutes}m`;
}

export function formatShortDate_24BCE2189(dateString) {
  return new Date(dateString).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short'
  });
}

export function getMostWatchedGenre_24BCE2189(watchlist, movies) {
  const counts = {};
  watchlist.forEach((item) => {
    const movie = movies.find((entry) => entry.id === item.movieId);
    if (!movie) {
      return;
    }
    movie.genre.forEach((genre) => {
      counts[genre] = (counts[genre] || 0) + 1;
    });
  });

  const entries = Object.entries(counts).sort((a, b) => b[1] - a[1]);
  return entries[0] ? { genre: entries[0][0], count: entries[0][1] } : null;
}

export function clamp_24BCE2189(value, min, max) {
  return Math.max(min, Math.min(max, value));
}
