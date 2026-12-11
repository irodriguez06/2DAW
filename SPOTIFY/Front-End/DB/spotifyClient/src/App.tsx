import './App.css';
import { Routes, Route, BrowserRouter, Link } from 'react-router';
import Header from './Components/PageEstructure/Header/Header';
import Play from './Pages/Authenticated/Play';
import User from './Pages/Authenticated/User';
import Profile from './Pages/Authenticated/Profile';
import Playlists from './Pages/Authenticated/Playlists';
import AddToPlaylist from './Pages/Authenticated/AddToPlaylist';
import Admin from './Pages/Admin/Admin';
import SongManagement from './Pages/Admin/SongManagement';
import PlaylistManagement from './Pages/Admin/PlaylistManagement';
import ArtistManagement from './Pages/Admin/ArtistManagement';
import UserManagement from './Pages/Admin/UserManagement';
import HistoryManagement from './Pages/Admin/HistoryManagement';

function App() {
  return (
    <BrowserRouter>
      <Header title="Spotify" user={'Isaac'} />
      <Routes>
        <Route
          path="/"
          element={
            <main>
              <Link to="/User">User</Link>
              <br />
              <Link to="/Admin">Admin</Link>
            </main>
          }
        />
        <Route path="/User" element={<User />} />
        <Route path="/Profile" element={<Profile />} />
        <Route path="/Playlists" element={<Playlists />} />
        <Route path="/Admin" element={<Admin />} />
        <Route path="/Play" element={<Play />} />
        <Route path="/AddToPlaylist/:trackId" element={<AddToPlaylist />} />
        <Route path="/SongManagement" element={<SongManagement />} />
        <Route path="/PlaylistManagement" element={<PlaylistManagement />} />
        <Route path="/ArtistManagement" element={<ArtistManagement />} />
        <Route path="/UserManagement" element={<UserManagement />} />
        <Route path="/HistoryManagement" element={<HistoryManagement />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App