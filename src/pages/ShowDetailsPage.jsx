import { useState, useEffect } from 'react';
import { useParams, Link } from 'wouter';
import { getShowDetails, stripHtml } from '../tvmazeApi';
import { useWatchlist } from '../atoms/WatchlistStore';
import { useFlashMessage } from '../atoms/FlashMessageStore';

export default function ShowDetailsPage() {
    const { id } = useParams();
    const [show, setShow] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const { addShow, isInWatchlist } = useWatchlist();
    const { showMessage } = useFlashMessage();

    useEffect(() => {
        async function fetchShow() {
            setLoading(true);
            setError('');
            try {
                const data = await getShowDetails(id);
                setShow(data);
            } catch (err) {
                setError('Show not found.');
            } finally {
                setLoading(false);
            }
        }
        fetchShow();
    }, [id]);

    if (loading) {
        return (
            <div className="text-center my-5">
                <div className="spinner-border" role="status"></div>
            </div>
        );
    }

    if (error) {
        return (
            <div>
                <div className="alert alert-danger">{error}</div>
                <Link href="/browse" className="btn btn-secondary">← Back to Browse</Link>
            </div>
        );
    }

    const { seasons, episodes } = show._embedded;

    function handleAdd() {
        addShow(show, episodes.length);
        showMessage(`${show.name} added to your watchlist!`, 'success');
    }

    return (
        <div>
            <Link href="/browse" className="btn btn-link px-0 mb-3">← Back to Browse</Link>

            <div className="row g-4">
                <div className="col-md-4">
                    <img
                        src={show.image?.original || 'https://placehold.co/400x560?text=No+Image'}
                        alt={show.name}
                        className="img-fluid rounded shadow"
                    />
                </div>

                <div className="col-md-8">
                    <h1>{show.name}</h1>
                    <p className="text-muted">
                        {show.genres.join(', ')} · {show.premiered?.slice(0, 4) || 'N/A'} · {show.status}
                    </p>
                    {show.rating?.average && <p className="fs-5">* {show.rating.average} / 10</p>}
                    <p>
                        <strong>Network:</strong>{' '}
                        {show.network?.name || show.webChannel?.name || 'Unknown'}
                    </p>
                    <p>{stripHtml(show.summary)}</p>

                    <div className="d-flex gap-4 mb-4">
                        <div><strong>{seasons.length}</strong> seasons</div>
                        <div><strong>{episodes.length}</strong> episodes</div>
                    </div>

                    {isInWatchlist(show.id) ? (
                        <Link href="/watchlist" className="btn btn-outline-success">
                            ✓ In your watchlist
                        </Link>
                    ) : (
                        <button className="btn btn-success" onClick={handleAdd}>+ Add to Watchlist</button>
                    )}
                </div>
            </div>
        </div>
    );
}