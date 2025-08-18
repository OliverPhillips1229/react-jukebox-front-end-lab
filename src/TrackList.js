import React from 'react';

function TrackList({ tracks, onEdit, onDelete, onPlay }) {
  return (
    <div className="track-list">
      <h2>Track List</h2>
      {tracks.length === 0 ? <p>No tracks found.</p> : (
        <ul>
          {tracks.map(track => (
            <li key={track.id}>
              <strong>{track.title}</strong> by {track.artist} ({track.album})
              <br />
              <button onClick={() => onPlay(track)}>Play</button>
              <button onClick={() => onEdit(track)}>Edit</button>
              <button onClick={() => onDelete(track.id)}>Delete</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default TrackList;
