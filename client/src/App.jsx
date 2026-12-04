import { Routes, Route, Outlet } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';
import Home from './pages/Home';
import Explore from './pages/Explore';
import DestinationDetails from './pages/DestinationDetails';
import Login from './pages/Login';
import Register from './pages/Register';
import Budget from './pages/Budget';
import MyTrips from './pages/MyTrips';
import TripPlanner from './pages/TripPlanner';
import Favorites from './pages/Favorites';
import AdminDashboard from './pages/AdminDashboard';
import NotFound from './pages/NotFound';

function Layout() {
  return (
    <>
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        {/* Public */}
        <Route path="/" element={<Home />} />
        <Route path="/destinations" element={<Explore />} />
        <Route path="/destinations/:id" element={<DestinationDetails />} />
        <Route path="/budget" element={<Budget />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Logged-in users only */}
        <Route element={<ProtectedRoute />}>
          <Route path="/trips" element={<MyTrips />} />
          <Route path="/trips/new" element={<TripPlanner />} />
          <Route path="/trips/:id/edit" element={<TripPlanner />} />
          <Route path="/favorites" element={<Favorites />} />
        </Route>

        {/* Admins only */}
        <Route element={<ProtectedRoute adminOnly />}>
          <Route path="/admin" element={<AdminDashboard />} />
        </Route>

        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
