import { useState } from 'react';
import { Link } from 'wouter';
import { useWatchlist, STATUSES } from '../stores/watchlistStore';
import { useFlashMessage } from '../stores/flashMessageStore';
import WatchlistItem from '../components/WatchlistItem';
import EditEntryForm from '../components/EditEntryForm';

export default function WatchlistPage() {
  const { watchlist, updateShow, removeShow } = useWatchlist();
  const { showMessage } = useFlashMessage();
  const [activeTab, setActiveTab] = useState('All');
  const [editingId, setEditingId] = useState(null);

  const tabs = ['All', ...STATUSES];

  const filtered =
    activeTab === 'All' ? watchlist : watchlist.filter((item) => item.status === activeTab);

  function countFor(tab) {
    return tab === 'All' ? watchlist.length : watchlist.filter((item) => item.status === tab).length;
  }

  function handleUpdate(id, values) {
    updateShow(id, values);
    setEditingId(null);
    showMessage('Watchlist entry updated.', 'success');
  }

  function handleDelete(item) {
    if (!window.confirm(`Remove ${item.name} from your watchlist?`)) return;
    removeShow(item.id);
    showMessage(`${item.name} removed from your watchlist.`, 'warning');
  }

  if (watchlist.length === 0) {
    return (
      <div className="text-center my-5">
        <h1>My Watchlist</h1>
        <p className="text-muted">Your watchlist is empty.</p>
        <Link href="/browse" className="btn btn-primary">Browse shows</Link>
      </div>
    );
  }

  return (
    <div>
      <h1 className="mb-4">My Watchlist</h1>

      <ul className="nav nav-pills mb-4">
        {tabs.map((tab) => (
          <li className="nav-item" key={tab}>
            <button
              className={`nav-link ${activeTab === tab ? 'active' : ''}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab} <span className="badge text-bg-light ms-1">{countFor(tab)}</span>
            </button>
          </li>
        ))}
      </ul>

      {filtered.length === 0 && (
        <p className="text-muted">No shows under "{activeTab}".</p>
      )}

      {filtered.map((item) =>
        editingId === item.id ? (
          <EditEntryForm
            key={item.id}
            item={item}
            onSave={(values) => handleUpdate(item.id, values)}
            onCancel={() => setEditingId(null)}
          />
        ) : (
          <WatchlistItem
            key={item.id}
            item={item}
            onEdit={() => setEditingId(item.id)}
            onDelete={() => handleDelete(item)}
          />
        )
      )}
    </div>
  );
}