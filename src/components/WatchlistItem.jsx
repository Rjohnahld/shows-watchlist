import { Link } from 'wouter';

export default function WatchlistItem({ item, onEdit, onDelete }) {
  const poster = item.image || 'https://placehold.co/210x295?text=No+Image';

  return (
    <div className="card mb-3 shadow-sm">
      <div className="row g-0">
        <div className="col-3 col-md-2">
          <img src={poster} className="img-fluid rounded-start" alt={item.name} />
        </div>
        <div className="col">
          <div className="card-body">
            <div className="d-flex justify-content-between align-items-start">
              <Link href={`/shows/${item.id}`} className="h5 card-title text-decoration-none">
                {item.name}
              </Link>
              <span className="badge text-bg-secondary">{item.status}</span>
            </div>
            <p className="small text-muted mb-1">
              Episodes watched: {item.episodesWatched} / {item.totalEpisodes}
            </p>
            <p className="small mb-1">
              My rating: {item.rating ? `${item.rating} / 10` : 'Not rated'}
            </p>
            {item.notes && <p className="small fst-italic mb-2">"{item.notes}"</p>}
            <button className="btn btn-sm btn-outline-primary me-2" onClick={onEdit}>Edit</button>
            <button className="btn btn-sm btn-outline-danger" onClick={onDelete}>Remove</button>
          </div>
        </div>
      </div>
    </div>
  );
}