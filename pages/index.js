import { useState, useEffect } from 'react';

const statusIcons = {
  new: '🟩 New',
  priority: '🟨 Priority',
  inprocess: '🟦 In Process',
  archived: '🟥 Archived',
  other: '⬜ Other'
};

export default function Dashboard() {
  const [tab, setTab] = useState('curated');
  const [statusFilter, setStatusFilter] = useState('all');
  const [curatedJobs, setCuratedJobs] = useState([]);
  const [quickviewJobs, setQuickviewJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  // Load jobs.json on mount
  useEffect(() => {
    fetch('/jobs.json')
      .then((res) => res.json())
      .then((data) => {
        const savedCurated = localStorage.getItem('curatedJobs');
        const savedQuick = localStorage.getItem('quickviewJobs');
        setCuratedJobs(savedCurated ? JSON.parse(savedCurated) : data.curated);
        setQuickviewJobs(savedQuick ? JSON.parse(savedQuick) : data.quickview);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Error loading jobs.json', err);
        setLoading(false);
      });
  }, []);

  const handleNoteChange = (jobs, setJobs, index, newNote, storageKey) => {
    const updated = [...jobs];
    updated[index].notes = newNote;
    setJobs(updated);
    localStorage.setItem(storageKey, JSON.stringify(updated));
  };

  const renderJobs = (jobs, setJobs, storageKey) => {
    const filtered = statusFilter === 'all' ? jobs : jobs.filter((j) => j.status === statusFilter);
    return (
      <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '20px' }}>
        <thead>
          <tr style={{ background: '#f5f5f5' }}>
            <th style={thStyle}>Title</th>
            <th style={thStyle}>Company</th>
            <th style={thStyle}>Location</th>
            <th style={thStyle}>Salary</th>
            <th style={thStyle}>Status</th>
            <th style={thStyle}>Notes</th>
            <th style={thStyle}>Link</th>
          </tr>
        </thead>
        <tbody>
          {filtered.map((job, i) => (
            <tr key={i} style={{ borderBottom: '1px solid #ddd' }}>
              <td style={tdStyle}>{job.title}</td>
              <td style={tdStyle}>{job.company}</td>
              <td style={tdStyle}>{job.location}</td>
              <td style={tdStyle}>{job.salary}</td>
              <td style={tdStyle}>{statusIcons[job.status]}</td>
              <td style={tdStyle}>
                <input
                  type="text"
                  value={job.notes}
                  onChange={(e) => handleNoteChange(jobs, setJobs, i, e.target.value, storageKey)}
                  style={{ width: '100%' }}
                />
              </td>
              <td style={tdStyle}><a href={job.link} target="_blank" rel="noopener noreferrer">View</a></td>
            </tr>
          ))}
        </tbody>
      </table>
    );
  };

  return (
    <div style={{ padding: '30px', fontFamily: 'Arial, sans-serif' }}>
      <h1>Head of Payments Job Dashboard</h1>
      <div style={{ marginTop: '20px' }}>
        <button onClick={() => setTab('curated')} style={{ marginRight: '10px' }}>🎯 Curated Roles</button>
        <button onClick={() => setTab('quickview')}>👀 Quickview Roles</button>
      </div>
      <div style={{ marginTop: '20px' }}>
        <label style={{ marginRight: '10px' }}>Filter by Status:</label>
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
          <option value="all">All</option>
          <option value="new">🟩 New</option>
          <option value="priority">🟨 Priority</option>
          <option value="inprocess">🟦 In Process</option>
          <option value="archived">🟥 Archived</option>
          <option value="other">Other</option>
        </select>
      </div>
      {loading ? <p>Loading job lists…</p> :
        (tab === 'curated'
          ? renderJobs(curatedJobs, setCuratedJobs, 'curatedJobs')
          : renderJobs(quickviewJobs, setQuickviewJobs, 'quickviewJobs'))}
    </div>
  );
}

const thStyle = { padding: '10px', textAlign: 'left', borderBottom: '2px solid #ccc' };
const tdStyle = { padding: '10px' };
