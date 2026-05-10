import { BrowserRouter, Routes, Route } from 'react-router-dom';
import MainLayout from './components/layouts/MainLayout/MainLayout';
import Dashboard from './components/pages/Dashboard/Dashboard';
import AllBookings from './components/pages/AllBookings/AllBookings';
import BookingById from './components/pages/BookingById/BookingById';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/bookings" element={<AllBookings />} />
          <Route path="/booking/search" element={<BookingById />} />
          <Route path="/booking/:id" element={<BookingById />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
