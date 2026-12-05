import { useState, useEffect } from 'react';
import ShowCard from '../components/ShowCard';
import { getShows, searchShows } from '../tvmazeApi';

export default function BrowsePage() {
    const [shows, setShows] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        loadDefaultShows();
    }, []);

    async function loadDefaultShows() {
        setLoading(true);
        setError('');
        try {
            const data = await getShows();
            setShows(data.slice(0, 24));
        } catch (err) {
            setError('Could not load shows. Please try again.');
        } finally {
            setLoading(false);
        }
    }

    async function handleSearch(e) {
        e.preventDefault();
        if (searchTerm.trim() === '') {
            loadDefaultShows();
            return;
        }
        setLoading(true);
        setError('');
        try {
            const results = await searchShows(searchTerm);
            setShows(results);
        } catch (err) {
            setError('Search failed. Please try again.');
        } finally {
            setLoading(false);
        }
    }

    return (
        <div>
            <h1 className="mb-4">Browse Shows</h1>

            <form onSubmit={handleSearch} className="d-flex gap-2 mb-4">
                <input
                    type="text"
                    className="form-control"
                    placeholder="Search for a show..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
                <button type="submit" className="btn btn-primary">Search</button>
            </form>

            {loading && (
                <div className="text-center my-5">
                    <div className="spinner-border" role="status"></div>
                </div>
            )}

            {error && <div className="alert alert-danger">{error}</div>}

            {!loading && !error && shows.length === 0 && (
                <p className="text-muted">No shows found for "{searchTerm}".</p>
            )}

            {!loading && !error && (
                <div className="row row-cols-2 row-cols-md-3 row-cols-lg-4 g-4">
                    {shows.map((show) => (
                        <div className="col" key={show.id}>
                            <ShowCard show={show} />
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}