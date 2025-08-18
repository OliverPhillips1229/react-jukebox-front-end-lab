const BASE_URL = `${import.meta.env.VITE_BACK_END_SERVER_URL}/tracks`;

export async function getTracks() {
  const res = await fetch(BASE_URL);
  if (!res.ok) throw new Error('Failed to fetch tracks');
  return res.json();
}

export async function addTrack(track) {
  const res = await fetch(BASE_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(track)
  });
  if (!res.ok) throw new Error('Failed to add track');
  return res.json();
}

export async function updateTrack(id, track) {
  const res = await fetch(`${BASE_URL}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(track)
  });
  if (!res.ok) throw new Error('Failed to update track');
  return res.json();
}

export async function deleteTrack(id) {
  const res = await fetch(`${BASE_URL}/${id}`, {
    method: 'DELETE'
  });
  if (!res.ok) throw new Error('Failed to delete track');
}
