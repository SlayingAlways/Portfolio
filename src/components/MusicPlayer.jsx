
import { useEffect, useRef, useState } from "react";
import Playlist from "../data/Playlist";
import "./MusicPlayer.css";

let youtubeApiPromise;
const INITIAL_VOLUME = 70;

function loadYouTubeAPI() {
  if (window.YT?.Player) {
    return Promise.resolve(window.YT);
  }

  if (!youtubeApiPromise) {
    youtubeApiPromise = new Promise((resolve, reject) => {
      const previousCallback = window.onYouTubeIframeAPIReady;

      window.onYouTubeIframeAPIReady = () => {
        previousCallback?.();
        resolve(window.YT);
      };

      const script = document.createElement("script");
      script.src = "https://www.youtube.com/iframe_api";
      script.async = true;
      script.onerror = reject;

      document.head.appendChild(script);
    });
  }

  return youtubeApiPromise;
}

// Automatically generate YouTube thumbnails
const getThumbnail = (videoId) =>
  `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;

export default function MusicPlayer({ onPlayerReady }) {
  const playerRef = useRef(null);
  const containerRef = useRef(null);
  const currentIndexRef = useRef(0);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [ready, setReady] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [playlistOpen, setPlaylistOpen] = useState(false);

  const [volume, setVolume] = useState(INITIAL_VOLUME);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [error, setError] = useState("");

  const currentTrack = Playlist[currentIndex];

  // Initialize YouTube player
  useEffect(() => {
    let cancelled = false;
    let player;

    async function initializePlayer() {
      try {
        const YT = await loadYouTubeAPI();

        if (cancelled || !containerRef.current) return;

        player = new YT.Player(containerRef.current, {
          width: "320",
          height: "200",

          videoId: Playlist[0]?.videoId,

          playerVars: {
            controls: 1,
            playsinline: 1,
            autoplay: 0,
            rel: 0
          },

          events: {
            onReady: (event) => {
              if (cancelled) {
                event.target.destroy();
                return;
              }

              playerRef.current = event.target;
              event.target.setVolume(INITIAL_VOLUME);
              setReady(true);
              onPlayerReady?.(event.target);
            },

            onStateChange: (event) => {
              if (event.data === YT.PlayerState.PLAYING) {
                setPlaying(true);
                setError("");
              }

              if (event.data === YT.PlayerState.PAUSED) {
                setPlaying(false);
              }

              if (event.data === YT.PlayerState.ENDED) {
                playTrack(
                  (currentIndexRef.current + 1) % Playlist.length
                );
              }
            },

            onError: (event) => {
              setPlaying(false);
              setError(`YouTube error: ${event.data}`);
            }
          }
        });

        playerRef.current = player;

      } catch {
        if (!cancelled) {
          setError("Unable to load YouTube player.");
          onPlayerReady?.(null);
        }
      }
    }

    if (Playlist.length > 0) {
      initializePlayer();
    }

    return () => {
      cancelled = true;
      playerRef.current?.destroy();
      playerRef.current = null;
      onPlayerReady?.(null);
    };
  }, [onPlayerReady]);

  // Playback progress
  useEffect(() => {
    if (!playing) return;

    const interval = setInterval(() => {
      const player = playerRef.current;

      if (player?.getCurrentTime) {
        setProgress(player.getCurrentTime());
        setDuration(player.getDuration());
      }
    }, 500);

    return () => clearInterval(interval);
  }, [playing]);

  // Volume control
  useEffect(() => {
    if (ready && playerRef.current) {
      playerRef.current.setVolume(volume);
    }
  }, [volume, ready]);

  // Play selected track
  function playTrack(index) {
    if (!Playlist.length) return;

    const nextIndex =
      (index + Playlist.length) % Playlist.length;

    currentIndexRef.current = nextIndex;

    setCurrentIndex(nextIndex);
    setProgress(0);
    setDuration(0);
    setError("");

    if (playerRef.current?.loadVideoById) {
      playerRef.current.loadVideoById(
        Playlist[nextIndex].videoId
      );
    }
  }

  // Play / Pause
  function togglePlay() {
    if (!ready || !playerRef.current) return;

    if (playing) {
      playerRef.current.pauseVideo();
    } else {
      playerRef.current.playVideo();
    }
  }

  // Next / Previous
  function nextTrack() {
    playTrack(currentIndexRef.current + 1);
  }

  function previousTrack() {
    if (progress > 3) {
      playerRef.current?.seekTo(0, true);
      return;
    }

    playTrack(currentIndexRef.current - 1);
  }

  // Seek
  function seek(event) {
    const value = Number(event.target.value);

    setProgress(value);
    playerRef.current?.seekTo(value, true);
  }

  // Format time
  function formatTime(time) {
    if (!Number.isFinite(time)) return "0:00";

    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);

    return `${minutes}:${String(seconds).padStart(2, "0")}`;
  }

  if (!Playlist.length) {
    return null;
  }

  return (
    <div className="void-player">
      {/* Keep the YouTube player mounted but completely hidden */}
      <div className="void-video-shell" aria-hidden="true">
        <div ref={containerRef} />
      </div>

      {/* Floating mini player */}

      {!expanded && (
        <div className="void-mini">

          <img
            src={getThumbnail(currentTrack.videoId)}
            alt={currentTrack.title}
          />

          <div className="void-mini-info">
            <strong>{currentTrack.title}</strong>
            <span>{currentTrack.artist}</span>
          </div>

          <button
            onClick={togglePlay}
            disabled={!ready}
            aria-label={playing ? "Pause music" : "Play music"}
          >
            <span className="material-symbols-outlined" aria-hidden="true">
              {playing ? "pause" : "play_arrow"}
            </span>
          </button>

          <button
            onClick={() => setExpanded(true)}
            aria-label="Expand music player"
          >
            <span className="material-symbols-outlined" aria-hidden="true">
              music_note
            </span>
          </button>

        </div>
      )}

      {/* Expanded player */}

      {expanded && (
        <div className="void-card">

          <div className="void-header">
            <span>Slay.Play</span>

            <button onClick={() => setExpanded(false)}>
              <span className="material-symbols-outlined" aria-hidden="true">
                close
              </span>
            </button>
          </div>

          {/* Track information */}

          <div className="void-song">

            <img
              src={getThumbnail(currentTrack.videoId)}
              alt={currentTrack.title}
            />

            <div>
              <h3>{currentTrack.title}</h3>
              <p>{currentTrack.artist}</p>
            </div>

          </div>

          {/* Waveform */}

          <div className={`void-wave ${playing ? "active" : ""}`}>
            {Array.from({ length: 28 }).map((_, i) => (
              <span key={i} style={{ "--i": i }} />
            ))}
          </div>

          {/* Progress bar */}

          <input
            className="void-progress"
            type="range"
            min="0"
            max={duration || 1}
            value={Math.min(progress, duration || 1)}
            onChange={seek}
            disabled={!ready || !duration}
          />

          <div className="void-time">
            <span>{formatTime(progress)}</span>
            <span>{formatTime(duration)}</span>
          </div>

          {/* Music controls */}

          <div className="void-controls">

            <button onClick={previousTrack} aria-label="Previous track">
              <span className="material-symbols-outlined" aria-hidden="true">
                skip_previous
              </span>
            </button>

            <button
              className="void-play"
              onClick={togglePlay}
              disabled={!ready}
            >
              <span className="material-symbols-outlined" aria-hidden="true">
                {playing ? "pause" : "play_arrow"}
              </span>
            </button>

            <button onClick={nextTrack} aria-label="Next track">
              <span className="material-symbols-outlined" aria-hidden="true">
                skip_next
              </span>
            </button>

          </div>

          {/* Volume */}

          <div className="void-volume">

            <span className="material-symbols-outlined" aria-hidden="true">
              volume_down
            </span>

            <input
              type="range"
              min="0"
              max="100"
              value={volume}
              onChange={(e) => setVolume(Number(e.target.value))}
            />

            <span className="material-symbols-outlined" aria-hidden="true">
              volume_up
            </span>

          </div>

          {/* Playlist */}

          <button
            className="void-list-toggle"
            onClick={() => setPlaylistOpen(!playlistOpen)}
          >
            Your Playlist
            <span className="material-symbols-outlined" aria-hidden="true">
              {playlistOpen ? "remove" : "add"}
            </span>
          </button>

          {playlistOpen && (
            <div className="void-list">

              {Playlist.map((song, index) => (
                <button
                  key={song.id}
                  className={
                    currentIndex === index ? "selected" : ""
                  }
                  onClick={() => playTrack(index)}
                >

                  <img
                    src={getThumbnail(song.videoId)}
                    alt=""
                  />

                  <div>
                    <strong>{song.title}</strong>
                    <span>{song.artist}</span>
                  </div>

                  <span className="material-symbols-outlined" aria-hidden="true">
                    {currentIndex === index ? "music_note" : "play_arrow"}
                  </span>

                </button>
              ))}

            </div>
          )}

          {error && (
            <p className="void-error">{error}</p>
          )}

        </div>
      )}

    </div>
  );
}
