/* PosterImage Component - Suyash | 24BCE2189 */
import React, { useState } from 'react';

function PosterImage_Suyash_24BCE2189({ movie, className, style }) {
  const [imgError_24BCE2189, setImgError_24BCE2189] = useState(false);
  const [isLoaded_24BCE2189, setIsLoaded_24BCE2189] = useState(false);

  if (!movie.poster || imgError_24BCE2189) {
    const fallbackLabel_24BCE2189 = movie.type === 'anime' ? 'ANIME' : 'FILM';
    return (
      <div className={className || 'movie-poster-placeholder'} style={{ background: `linear-gradient(135deg, ${movie.color} 0%, ${movie.color}dd 100%)`, ...style }}>
        <span>{fallbackLabel_24BCE2189}</span>
      </div>
    );
  }

  return (
    <div className="poster-shell-24BCE2189" style={style}>
      {!isLoaded_24BCE2189 && <div className="poster-skeleton-24BCE2189" />}
      <img
        src={movie.poster}
        alt={`${movie.title} poster`}
        className={`${className || 'movie-poster-24BCE2189'} ${isLoaded_24BCE2189 ? 'poster-loaded-24BCE2189' : 'poster-hidden-24BCE2189'}`}
        onLoad={() => setIsLoaded_24BCE2189(true)}
        onError={() => setImgError_24BCE2189(true)}
        loading="lazy"
      />
    </div>
  );
}

export default PosterImage_Suyash_24BCE2189;
