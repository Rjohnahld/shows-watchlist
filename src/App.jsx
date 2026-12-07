import { Route, Switch } from 'wouter';
import Navbar from './components/Navbar';
import FlashMessage from './components/FlashMessage';
import HomePage from './pages/HomePage';
import BrowsePage from './pages/BrowsePage';
import ShowDetailsPage from './pages/ShowDetailsPage';
import WatchlistPage from './pages/WatchlistPage';

export default function App() {
  return (
    <>
      <Navbar />
      <main className="container my-4">
        <FlashMessage />
        <Switch>
          <Route path="/" component={HomePage} />
          <Route path="/browse" component={BrowsePage} />
          <Route path="/shows/:id" component={ShowDetailsPage} />
          <Route path="/watchlist" component={WatchlistPage} />
          <Route>
            <h2>404 - Page not found</h2>
          </Route>
        </Switch>
      </main>
    </>
  );
}