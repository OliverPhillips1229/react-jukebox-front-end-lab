import React from 'react';
// ...existing code...
function NowPlaying({ track }) {
  if (!track) return null;
  return (
    <div className="now-playing">
      <h2>Now Playing</h2>
      <p>
        <strong>{track.title}</strong> by {track.artist} ({track.album})
      </p>
    </div>
  );
}

export default NowPlaying;
