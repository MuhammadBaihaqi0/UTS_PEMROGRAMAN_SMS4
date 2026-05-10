import { useNavigate } from 'react-router-dom';
import Badge from '../../atoms/Badge/Badge';
import './BookingTable.css';

const BookingTable = ({ bookings }) => {
  const navigate = useNavigate();

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  if (!bookings || bookings.length === 0) {
    return (
      <div className="table-empty">
        <span className="table-empty__icon">📭</span>
        <p className="table-empty__text">Tidak ada data booking ditemukan</p>
      </div>
    );
  }

  return (
    <div className="table-wrapper">
      <table className="booking-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Pelanggan</th>
            <th>Lapangan</th>
            <th>Olahraga</th>
            <th>Tanggal</th>
            <th>Waktu</th>
            <th>Durasi</th>
            <th>Harga</th>
            <th>Status</th>
            <th>Aksi</th>
          </tr>
        </thead>
        <tbody>
          {bookings.map((booking, index) => (
            <tr key={booking.id} className="table-row" style={{ animationDelay: `${index * 0.05}s` }}>
              <td>
                <span className="table-id">#{booking.id}</span>
              </td>
              <td>
                <div className="table-customer">
                  <span className="table-customer__name">{booking.customer_name}</span>
                  <span className="table-customer__email">{booking.email}</span>
                </div>
              </td>
              <td>{booking.court_name}</td>
              <td>
                <span className="table-sport">{booking.sport_type}</span>
              </td>
              <td>{booking.booking_date}</td>
              <td>
                <span className="table-time">{booking.start_time} - {booking.end_time}</span>
              </td>
              <td>{booking.duration_hours} jam</td>
              <td>
                <span className="table-price">{formatCurrency(booking.price)}</span>
              </td>
              <td>
                <Badge status={booking.status} />
              </td>
              <td>
                <button
                  className="table-action-btn"
                  onClick={() => navigate(`/booking/${booking.id}`)}
                >
                  Detail →
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default BookingTable;
