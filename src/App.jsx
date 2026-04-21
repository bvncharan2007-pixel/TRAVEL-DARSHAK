
import { Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ToastProvider } from './context/ToastContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import PrivateRoute from './components/PrivateRoute';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import TouristDashboard from './pages/TouristDashboard';
import GuideDashboard from './pages/GuideDashboard';
import AdminDashboard from './pages/AdminDashboard';
import GuideDetails from './pages/GuideDetails';
import PlaceGuides from './pages/PlaceGuides';
import JourneyPage from './pages/JourneyPage';
import TouristProfile from './pages/TouristProfile';
import SubPlaces from './pages/SubPlaces';

function App() {
  return (
    <AuthProvider>
      <ToastProvider>
        <div className="min-h-screen bg-gray-50 font-sans">
          <Navbar />
          <main className="pt-20">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/guide/:id" element={<GuideDetails />} />
              <Route
                path="/place/:id/guides"
                element={
                  <PrivateRoute roles={['tourist']}>
                    <PlaceGuides />
                  </PrivateRoute>
                }
              />
              <Route
                path="/place/:id/subplaces"
                element={
                  <PrivateRoute roles={['tourist']}>
                    <SubPlaces />
                  </PrivateRoute>
                }
              />
              <Route
                path="/place/:id/subplace/:subPlaceId/guides"
                element={
                  <PrivateRoute roles={['tourist']}>
                    <PlaceGuides />
                  </PrivateRoute>
                }
              />
              <Route
                path="/journey/:bookingId"
                element={
                  <PrivateRoute roles={['tourist', 'guide']}>
                    <JourneyPage />
                  </PrivateRoute>
                }
              />

              <Route
                path="/tourist-dashboard"
                element={
                  <PrivateRoute roles={['tourist']}>
                    <div className="container mx-auto px-4 py-8">
                      <TouristDashboard />
                    </div>
                  </PrivateRoute>
                }
              />

              <Route
                path="/profile"
                element={
                  <PrivateRoute roles={['tourist', 'guide']}>
                    <div className="container mx-auto px-4 py-8">
                      <TouristProfile />
                    </div>
                  </PrivateRoute>
                }
              />

              <Route
                path="/guide-dashboard"
                element={
                  <PrivateRoute roles={['guide']}>
                    <div className="container mx-auto px-4 py-8">
                      <GuideDashboard />
                    </div>
                  </PrivateRoute>
                }
              />

              <Route
                path="/admin-dashboard"
                element={
                  <PrivateRoute roles={['admin']}>
                    <div className="container mx-auto px-4 py-8">
                      <AdminDashboard />
                    </div>
                  </PrivateRoute>
                }
              />
            </Routes>
          </main>
          <Footer />
        </div>
      </ToastProvider>
    </AuthProvider>
  );
}

export default App;
