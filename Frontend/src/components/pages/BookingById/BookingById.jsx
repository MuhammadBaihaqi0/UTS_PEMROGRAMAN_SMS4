import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { getBookingById } from '../../../services/api';
import Input from '../../atoms/Input/Input';
import Button from '../../atoms/Button/Button';
import Spinner from '../../atoms/Spinner/Spinner';
import BookingDetailOrganism from '../../organisms/BookingDetail/BookingDetail';
import './BookingById.css';

const BookingById = () => {
  const { id: paramId } = useParams();
  const [bookingId, setBookingId] = useState(paramId || '');
  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searched, setSearched] = useState(false);

  const handleSearch = async (searchId) => {
    const idToSearch = searchId || bookingId;
    if (!idToSearch) return;

    try {
      setLoading(true);
      setError(null);
      setBooking(null);
      const response = await getBookingById(idToSearch);
      setBooking(response.data);
      setSearched(true);
    } catch (err) {
      setError(`Booking dengan ID #${idToSearch} tidak ditemukan`);
      setSearched(true);
    } finally {
      setLoading(false);
    }
  };

  // Auto-search if param ID exists
  useState(() => {
    if (paramId) {
      handleSearch(paramId);
    }
  }, [paramId]);

  return (
    <div className="booking-by-id">
      <div className="booking-by-id__header">
        <h2 className="booking-by-id__title">Cari Booking</h2>
        <p className="booking-by-id__desc">Masukkan ID booking untuk melihat detail</p>
      </div>

      <div className="booking-by-id__search">
        <div className="booking-by-id__search-form">
          <Input
            id="booking-id-input"
            type="number"
            placeholder="Masukkan ID Booking (contoh: 1)"
            value={bookingId}
            onChange={(e) => setBookingId(e.target.value)}
            icon="🔍"
          />
          <Button onClick={() => handleSearch()} variant="primary" size="md">
            Cari
          </Button>
        </div>
      </div>

      {loading && <Spinner />}

      {error && searched && (
        <div className="booking-by-id__error">
          <span className="booking-by-id__error-icon">😕</span>
          <p className="booking-by-id__error-text">{error}</p>
        </div>
      )}

      {booking && <BookingDetailOrganism booking={booking} />}

      {!booking && !loading && !error && !searched && (
        <div className="booking-by-id__empty">
          <span className="booking-by-id__empty-icon">🔎</span>
          <p className="booking-by-id__empty-text">Masukkan ID booking di atas untuk mulai mencari</p>
        </div>
      )}
    </div>
  );
};

export default BookingById;
