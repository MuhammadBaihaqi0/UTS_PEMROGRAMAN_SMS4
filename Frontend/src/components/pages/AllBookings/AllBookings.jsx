import { useState, useEffect } from 'react';
import { getAllBookings } from '../../../services/api';
import SearchBar from '../../molecules/SearchBar/SearchBar';
import FilterSelect from '../../molecules/FilterSelect/FilterSelect';
import BookingTable from '../../organisms/BookingTable/BookingTable';
import Spinner from '../../atoms/Spinner/Spinner';
import './AllBookings.css';

const AllBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [sportFilter, setSportFilter] = useState('');

  useEffect(() => {
    fetchBookings();
  }, []);

  useEffect(() => {
    filterBookings();
  }, [bookings, searchQuery, statusFilter, sportFilter]);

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

  const filterBookings = () => {
    let result = [...bookings];

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(b =>
        b.customer_name.toLowerCase().includes(q) ||
        b.email.toLowerCase().includes(q) ||
        b.court_name.toLowerCase().includes(q) ||
        b.id.toString().includes(q)
      );
    }

    if (statusFilter) {
      result = result.filter(b => b.status === statusFilter);
    }

    if (sportFilter) {
      result = result.filter(b => b.sport_type === sportFilter);
    }

    setFiltered(result);
  };

  const statusOptions = [
    { value: '', label: 'Semua Status' },
    { value: 'Confirmed', label: 'Confirmed' },
    { value: 'Pending', label: 'Pending' },
    { value: 'Cancelled', label: 'Cancelled' },
  ];

  const sportOptions = [
    { value: '', label: 'Semua Olahraga' },
    { value: 'Futsal', label: 'Futsal' },
    { value: 'Badminton', label: 'Badminton' },
    { value: 'Basketball', label: 'Basketball' },
    { value: 'Volleyball', label: 'Volleyball' },
    { value: 'Tennis', label: 'Tennis' },
    { value: 'Table Tennis', label: 'Table Tennis' },
  ];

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
    <div className="all-bookings">
      <div className="all-bookings__header">
        <div>
          <h2 className="all-bookings__title">Semua Booking</h2>
          <p className="all-bookings__desc">Menampilkan {filtered.length} dari {bookings.length} booking</p>
        </div>
      </div>

      <div className="all-bookings__filters">
        <SearchBar onSearch={setSearchQuery} placeholder="Cari nama, email, lapangan..." />
        <div className="all-bookings__filter-group">
          <FilterSelect
            id="status-filter"
            options={statusOptions}
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          />
          <FilterSelect
            id="sport-filter"
            options={sportOptions}
            value={sportFilter}
            onChange={(e) => setSportFilter(e.target.value)}
          />
        </div>
      </div>

      <BookingTable bookings={filtered} />
    </div>
  );
};

export default AllBookings;
