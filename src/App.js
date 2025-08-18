import React, { useState, useEffect } from 'react';
import TrackList from './components/TrackList';
import TrackForm from './components/TrackForm';
import NowPlaying from './components/NowPlaying';

function App() {
  const [tracks, setTracks] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingTrack, setEditingTrack] = useState(null);
  const [nowPlaying, setNowPlaying] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const API_BASE = 'http://localhost:3000';
  useEffect(() => {
    setLoading(true);
    setError(null);
    fetch(`${API_BASE}/api/tracks`)
      .then(res => {
        if (!res.ok) throw new Error('Failed to fetch tracks');
        return res.json();
      })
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
    fetch(`${API_BASE}/api/tracks/${id}`, { method: 'DELETE' })
      .then(res => {
        if (!res.ok) throw new Error('Failed to delete track');
        setTracks(tracks.filter(t => t.id !== id));
      })
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  };

  const handleFormSubmit = (track) => {
    setLoading(true);
    setError(null);
    if (editingTrack) {
      // Update
      fetch(`${API_BASE}/api/tracks/${editingTrack.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(track)
      })
        .then(res => {
          if (!res.ok) throw new Error('Failed to update track');
          return res.json();
        })
        .then(updated => {
          setTracks(tracks.map(t => t.id === updated.id ? updated : t));
          setShowForm(false);
          setEditingTrack(null);
        })
        .catch(err => setError(err.message))
        .finally(() => setLoading(false));
    } else {
      // Create
      fetch(`${API_BASE}/api/tracks`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(track)
      })
        .then(res => {
          if (!res.ok) throw new Error('Failed to add track');
          return res.json();
        })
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
      <button onClick={handleAddNew} disabled={loading}>Add New Track</button>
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
}

export default App;
