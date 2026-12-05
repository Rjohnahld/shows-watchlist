import { Link } from 'wouter';

export default function ShowCard({ show }) {
    const poster = show.image?.medium || 'https://placehold.co/210x295?text=No+Image';

    return (
        <div className="card h-100 shadow-sm">
            <img src={poster} className="card-img-top" alt={show.name} />
            <div className="card-body d-flex flex-column">
                <h5 className="card-title">{show.name}</h5>
                <p className="card-text text-muted small mb-2">
                    {show.genres.length > 0 ? show.genres.join(', ') : 'No genre'}
                </p>
                <p className="mb-2">
                    {show.rating?.average ? `⭐ ${show.rating.average}` : 'No rating yet'}
                </p>
                <Link href={`/shows/${show.id}`} className="btn btn-outline-primary btn-sm mt-auto">
                    View details
                </Link>
            </div>
        </div>
    );
}