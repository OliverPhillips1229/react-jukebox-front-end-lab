import './Jukebox.css';
import React, { useState, useEffect } from 'react';
import TrackList from './TrackList.jsx';
import TrackForm from './TrackForm.jsx';
import NowPlaying from './NowPlaying.jsx';
import { getTracks, addTrack, updateTrack, deleteTrack } from '../services/trackService';

const App = () => {
  const [tracks, setTracks] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingTrack, setEditingTrack] = useState(null);
  const [nowPlaying, setNowPlaying] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    getTracks()
      .then(data => setTracks(data))
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const handleAddNew = () => {
    setEditingTrack(null);
    setShowForm(true);
    setError(null);
  };

  const handleEdit = (track) => {
    setEditingTrack(track);
    setShowForm(true);
    setError(null);
  };

  const handleDelete = (id) => {
    setLoading(true);
    setError(null);
    deleteTrack(id)
      .then(() => setTracks(tracks.filter(t => t._id !== id)))
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  };

  const handleFormSubmit = (track) => {
    setLoading(true);
    setError(null);
    if (editingTrack) {
      updateTrack(editingTrack._id, track)
        .then(updated => {
          setTracks(tracks.map(t => t._id === updated._id ? updated : t));
          setShowForm(false);
          setEditingTrack(null);
        })
        .catch(err => setError(err.message))
        .finally(() => setLoading(false));
    } else {
      addTrack(track)
        .then(newTrack => {
          setTracks([...tracks, newTrack]);
          setShowForm(false);
        })
        .catch(err => setError(err.message))
        .finally(() => setLoading(false));
    }
  };

  const handlePlay = (track) => {
    setNowPlaying(track);
  };

  return (
    <div className="App">
      <h1>Reactville Jukebox</h1>
  <button className="add-track-btn" onClick={handleAddNew} disabled={loading}>Add New Track</button>
      {loading && <p>Loading...</p>}
      {error && <p style={{ color: 'red' }}>Error: {error}</p>}
      <TrackList
        tracks={tracks}
        onEdit={handleEdit}
        onDelete={handleDelete}
        onPlay={handlePlay}
      />
      {showForm && (
        <TrackForm
          track={editingTrack}
          onSubmit={handleFormSubmit}
          onCancel={() => setShowForm(false)}
        />
      )}
      {nowPlaying && <NowPlaying track={nowPlaying} />}
    </div>
  );
};

export default App;
