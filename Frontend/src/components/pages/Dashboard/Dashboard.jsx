import { useState, useEffect } from 'react';
import { getAllBookings } from '../../../services/api';
import StatCard from '../../molecules/StatCard/StatCard';
import BookingTable from '../../organisms/BookingTable/BookingTable';
import Spinner from '../../atoms/Spinner/Spinner';
import './Dashboard.css';

const Dashboard = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      setLoading(true);
      const response = await getAllBookings();
      setBookings(response.data || []);
    } catch (err) {
      setError('Gagal memuat data. Pastikan backend sudah berjalan.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const stats = {
    total: bookings.length,
    confirmed: bookings.filter(b => b.status === 'Confirmed').length,
    pending: bookings.filter(b => b.status === 'Pending').length,
    cancelled: bookings.filter(b => b.status === 'Cancelled').length,
    totalRevenue: bookings.filter(b => b.status === 'Confirmed').reduce((sum, b) => sum + b.price, 0),
  };

  if (loading) return <Spinner />;

  if (error) {
    return (
      <div className="error-state">
        <span className="error-state__icon">⚠️</span>
        <p className="error-state__text">{error}</p>
        <button className="error-state__retry" onClick={fetchBookings}>Coba Lagi</button>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <div className="dashboard__header">
        <div>
          <h2 className="dashboard__title">Dashboard</h2>
          <p className="dashboard__desc">Ringkasan sistem booking lapangan olahraga</p>
        </div>
      </div>

      <div className="dashboard__stats">
        <StatCard icon="📋" label="Total Booking" value={stats.total} color="#6366f1" />
        <StatCard icon="✅" label="Confirmed" value={stats.confirmed} color="#22c55e" />
        <StatCard icon="⏳" label="Pending" value={stats.pending} color="#eab308" />
        <StatCard icon="❌" label="Cancelled" value={stats.cancelled} color="#ef4444" />
        <StatCard
          icon="💰"
          label="Total Pendapatan"
          value={new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(stats.totalRevenue)}
          color="#06b6d4"
        />
      </div>

      <div className="dashboard__section">
        <h3 className="dashboard__section-title">Booking Terbaru</h3>
        <BookingTable bookings={bookings.slice(0, 5)} />
      </div>
    </div>
  );
};

export default Dashboard;
