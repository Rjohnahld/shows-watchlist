import { useAtom } from 'jotai';
import { atomWithStorage } from 'jotai/utils';

export const STATUSES = ['Plan to Watch', 'Watching', 'Completed', 'Dropped'];

export const watchlistAtom = atomWithStorage('watchlist', []);

export const useWatchlist = () => {
  const [watchlist, setWatchlist] = useAtom(watchlistAtom);

  const addShow = (show, totalEpisodes) => {
    const newItem = {
      id: show.id,
      name: show.name,
      image: show.image?.medium || null,
      genres: show.genres,
      totalEpisodes,
      status: 'Plan to Watch',
      episodesWatched: 0,
      rating: '',
      notes: '',
      dateAdded: new Date().toISOString(),
    };
    setWatchlist([...watchlist, newItem]);
  };

  const updateShow = (id, values) => {
    setWatchlist(watchlist.map((item) => (item.id === id ? { ...item, ...values } : item)));
  };

  const removeShow = (id) => {
    setWatchlist(watchlist.filter((item) => item.id !== id));
  };

  const isInWatchlist = (id) => watchlist.some((item) => item.id === id);

  return { watchlist, addShow, updateShow, removeShow, isInWatchlist };
};