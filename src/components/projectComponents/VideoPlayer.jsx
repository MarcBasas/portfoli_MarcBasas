import React, { useRef, useState, useEffect, useCallback } from 'react';
import PropTypes from 'prop-types';
import useIsMobile from '../../utils/UseIsMobile';
import './VideoPlayer.css';

/**
 * Reproductor de video personalizado y responsive.
 * @param {string} src - URL del video
 * @param {string} poster - Imagen de portada
 * @param {string} title - Título del video (SEO)
 */
const VideoPlayer = React.memo(function VideoPlayer({ src, poster, title = 'Marc Basas project video' }) {
  const wrapperRef = useRef(null);
  const videoRef = useRef(null);
  const progressBarRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showControls, setShowControls] = useState(false);
  const [error, setError] = useState(false);
  const hideTimeout = useRef(null);
  const [progress, setProgress] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const isMobile = useIsMobile();

  // Detectar iOS Safari específicamente
  const isIOSSafari = /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;

  // Handlers
  const togglePlay = useCallback(() => {
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      videoRef.current.play();
      setIsPlaying(true);
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  }, []);

  const handleFullscreenChange = useCallback(() => {
    // Para iOS Safari, necesitamos escuchar eventos diferentes
    if (isIOSSafari) {
      setIsFullscreen(!!document.webkitFullscreenElement);
    } else {
      setIsFullscreen(!!document.fullscreenElement);
    }
  }, [isIOSSafari]);

  const toggleFullscreen = useCallback(() => {
    if (!videoRef.current) return;
    
    if (isIOSSafari) {
      // En iOS Safari, usar webkitEnterFullscreen directamente en el video
      if (videoRef.current.webkitDisplayingFullscreen) {
        videoRef.current.webkitExitFullscreen();
      } else {
        videoRef.current.webkitEnterFullscreen();
      }
    } else {
      // Para otros navegadores, usar la API estándar
      if (document.fullscreenElement) {
        document.exitFullscreen();
      } else {
        wrapperRef.current.requestFullscreen().catch(err => {
          console.warn('Error al intentar pantalla completa:', err);
        });
      }
    }
  }, [isIOSSafari]);

  const handleMouseEnter = () => {
    setShowControls(true);
    if (hideTimeout.current) {
      clearTimeout(hideTimeout.current);
    }
  };

  const handleMouseLeave = () => {
    hideTimeout.current = setTimeout(() => {
      setShowControls(false);
    }, 1500);
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (isIOSSafari && videoRef.current?.webkitDisplayingFullscreen) {
          videoRef.current.webkitExitFullscreen();
        } else if (document.fullscreenElement) {
          document.exitFullscreen();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isIOSSafari]);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    
    const onPlay = () => setIsPlaying(true);
    const onPause = () => setIsPlaying(false);
    
    // Eventos de fullscreen específicos para iOS Safari
    const onWebkitEnterFullscreen = () => setIsFullscreen(true);
    const onWebkitExitFullscreen = () => setIsFullscreen(false);
    
    v.addEventListener('play', onPlay);
    v.addEventListener('pause', onPause);
    
    if (isIOSSafari) {
      v.addEventListener('webkitbeginfullscreen', onWebkitEnterFullscreen);
      v.addEventListener('webkitendfullscreen', onWebkitExitFullscreen);
      document.addEventListener('webkitfullscreenchange', handleFullscreenChange);
    } else {
      document.addEventListener('fullscreenchange', handleFullscreenChange);
    }
    
    return () => {
      v.removeEventListener('play', onPlay);
      v.removeEventListener('pause', onPause);
      
      if (isIOSSafari) {
        v.removeEventListener('webkitbeginfullscreen', onWebkitEnterFullscreen);
        v.removeEventListener('webkitendfullscreen', onWebkitExitFullscreen);
        document.removeEventListener('webkitfullscreenchange', handleFullscreenChange);
      } else {
        document.removeEventListener('fullscreenchange', handleFullscreenChange);
      }
    };
  }, [handleFullscreenChange, isIOSSafari]);

  useEffect(() => {
    return () => {
      if (hideTimeout.current) {
        clearTimeout(hideTimeout.current);
      }
    };
  }, []);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    const updateProgress = () => {
      if (!isDragging) {
        setProgress(v.currentTime / v.duration || 0);
      }
    };
    v.addEventListener('timeupdate', updateProgress);
    v.addEventListener('loadedmetadata', updateProgress);
    return () => {
      v.removeEventListener('timeupdate', updateProgress);
      v.removeEventListener('loadedmetadata', updateProgress);
    };
  }, [isDragging]);

  // Progress bar handlers
  const handleProgressClick = (e) => {
    // Medir siempre la barra: al arrastrar, e.target es lo que haya bajo el cursor
    const rect = progressBarRef.current?.getBoundingClientRect();
    if (!rect) return;
    const { clientX } = e.changedTouches ? e.changedTouches[0] : e;
    const x = clientX - rect.left;
    const percent = Math.max(0, Math.min(1, x / rect.width));
    if (videoRef.current && videoRef.current.duration) {
      videoRef.current.currentTime = percent * videoRef.current.duration;
    }
    setProgress(percent);
  };

  const handleProgressMouseDown = (e) => {
    setIsDragging(true);
    handleProgressClick(e);
    window.addEventListener('mousemove', handleProgressMouseMove);
    window.addEventListener('mouseup', handleProgressMouseUp);
    window.addEventListener('touchmove', handleProgressMouseMove);
    window.addEventListener('touchend', handleProgressMouseUp);
  };

  const handleProgressMouseMove = (e) => {
    handleProgressClick(e);
  };

  const handleProgressMouseUp = (e) => {
    handleProgressClick(e);
    setIsDragging(false);
    window.removeEventListener('mousemove', handleProgressMouseMove);
    window.removeEventListener('mouseup', handleProgressMouseUp);
    window.removeEventListener('touchmove', handleProgressMouseMove);
    window.removeEventListener('touchend', handleProgressMouseUp);
  };

  // Un control deslizante debe poder moverse también con el teclado
  const handleProgressKeyDown = (e) => {
    const video = videoRef.current;
    const step = { ArrowRight: 5, ArrowUp: 5, ArrowLeft: -5, ArrowDown: -5 }[e.key];
    if (!step || !video?.duration) return;
    e.preventDefault();
    video.currentTime = Math.max(0, Math.min(video.duration, video.currentTime + step));
  };

  const handleVideoError = () => {
    setError(true);
  };

  // Render
  return (
    <section
      className={`video-player-container${isFullscreen ? ' fullscreen' : ''}`}
      aria-label="Marc Basas video player"
      tabIndex={-1}
      role="region"
      itemScope
      itemType="https://schema.org/VideoObject"
    >
      <meta itemProp="author" content="Marc Basas" />
      <div
        className="video-wrapper"
        ref={wrapperRef}
        onMouseEnter={!isMobile ? handleMouseEnter : undefined}
        onMouseLeave={!isMobile ? handleMouseLeave : undefined}
        onTouchStart={isMobile ? handleMouseEnter : undefined}
        onTouchEnd={isMobile ? handleMouseLeave : undefined}
      >
        {error ? (
          <div className="video-error-fallback" role="alert" style={{color: 'red', width: '100%', textAlign: 'center', padding: '2rem'}}>
            The video could not be loaded. Please try again later.
          </div>
        ) : (
          <video
            ref={videoRef}
            src={src}
            poster={poster}
            className="video-element"
            autoPlay
            muted
            playsInline
            controls={false}
            title={title}
            aria-label={title}
            tabIndex={0}
            itemProp="contentUrl"
            onError={handleVideoError}
          />
        )}
        {/* Custom controls for desktop, native for mobile */}
        {!error && (
          <>
            <div
              ref={progressBarRef}
              className="video-progress-bar"
              onClick={handleProgressClick}
              onMouseDown={handleProgressMouseDown}
              onKeyDown={handleProgressKeyDown}
              style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: '4px', cursor: 'pointer', zIndex: 10 }}
              role="slider"
              aria-label="Video progress"
              aria-valuenow={Math.round(progress * 100)}
              aria-valuemin={0}
              aria-valuemax={100}
              tabIndex={0}
            >
              <div
                className="video-progress-bar-inner"
                style={{
                  width: `${progress * 100}%`,
                  height: '100%',
                  background: 'var(--color-menu)',
                  transition: isDragging ? 'none' : 'width 0.35s cubic-bezier(0.4,0,0.2,1)',
                }}
              />
              <div
                className="video-progress-bar-bg"
                style={{
                  position: 'absolute',
                  left: 0,
                  top: 0,
                  width: '100%',
                  height: '100%',
                  background: 'rgba(19,19,19,0.3)',
                  pointerEvents: 'none',
                }}
              />
            </div>
            <nav
              className={`video-controls${isFullscreen ? ' fullscreen' : ''}${showControls ? ' visible' : ''}`}
              aria-label="Video controls"
              tabIndex={-1}
            >
              <div className="controls-left">
                <button
                  onClick={togglePlay}
                  className="video-btn"
                  aria-label={isPlaying ? 'Pause video' : 'Play video'}
                  title={isPlaying ? 'Pause video' : 'Play video'}
                  type="button"
                  tabIndex={0}
                  role="button"
                >
                  {isPlaying ? '[  PAUSE  ]' : '[  PLAY  ]'}
                </button>
              </div>
              <div className="controls-right">
                <button
                  onClick={toggleFullscreen}
                  className="video-btn"
                  aria-label="Fullscreen"
                  title="Fullscreen"
                  type="button"
                  tabIndex={0}
                  role="button"
                >
                  [  FULLSCREEN  ]
                </button>
              </div>
            </nav>
          </>
        )}
      </div>
    </section>
  );
});

VideoPlayer.propTypes = {
  src: PropTypes.string.isRequired,
  poster: PropTypes.string,
  title: PropTypes.string,
};

export default VideoPlayer;

