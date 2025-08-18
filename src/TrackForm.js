import React, { useState, useEffect } from 'react';

function TrackForm({ track, onSubmit, onCancel }) {
  const [title, setTitle] = useState('');
  const [artist, setArtist] = useState('');
  const [album, setAlbum] = useState('');

  useEffect(() => {
    if (track) {
      setTitle(track.title);
      setArtist(track.artist);
      setAlbum(track.album);
    } else {
      setTitle('');
      setArtist('');
      setAlbum('');
    }
  }, [track]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ title, artist, album });
  };

  return (
    <form onSubmit={handleSubmit} className="track-form">
      <h2>{track ? 'Edit Track' : 'Add New Track'}</h2>
      <label>
        Title:
        <input value={title} onChange={e => setTitle(e.target.value)} required />
      </label>
      <label>
        Artist:
        <input value={artist} onChange={e => setArtist(e.target.value)} required />
      </label>
      <label>
        Album:
        <input value={album} onChange={e => setAlbum(e.target.value)} required />
      </label>
      <button type="submit">{track ? 'Update' : 'Add'}</button>
      <button type="button" onClick={onCancel}>Cancel</button>
    </form>
  );
}

export default TrackForm;
