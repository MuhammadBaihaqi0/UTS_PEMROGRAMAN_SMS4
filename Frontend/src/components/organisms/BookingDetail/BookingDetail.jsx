import Badge from '../../atoms/Badge/Badge';
import './BookingDetail.css';

const BookingDetail = ({ booking }) => {
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  if (!booking) return null;

  return (
    <div className="booking-detail">
      <div className="booking-detail__header">
        <div className="booking-detail__id">
          <span className="booking-detail__id-label">Booking</span>
          <span className="booking-detail__id-value">#{booking.id}</span>
        </div>
        <Badge status={booking.status} />
      </div>

      <div className="booking-detail__grid">
        <div className="detail-card">
          <div className="detail-card__icon">👤</div>
          <div className="detail-card__content">
            <h3 className="detail-card__title">Informasi Pelanggan</h3>
            <div className="detail-card__rows">
              <div className="detail-row">
                <span className="detail-row__label">Nama</span>
                <span className="detail-row__value">{booking.customer_name}</span>
              </div>
              <div className="detail-row">
                <span className="detail-row__label">Email</span>
                <span className="detail-row__value">{booking.email}</span>
              </div>
              <div className="detail-row">
                <span className="detail-row__label">Telepon</span>
                <span className="detail-row__value">{booking.phone || '-'}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="detail-card">
          <div className="detail-card__icon">🏟️</div>
          <div className="detail-card__content">
            <h3 className="detail-card__title">Detail Lapangan</h3>
            <div className="detail-card__rows">
              <div className="detail-row">
                <span className="detail-row__label">Lapangan</span>
                <span className="detail-row__value">{booking.court_name}</span>
              </div>
              <div className="detail-row">
                <span className="detail-row__label">Jenis Olahraga</span>
                <span className="detail-row__value">{booking.sport_type}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="detail-card">
          <div className="detail-card__icon">📅</div>
          <div className="detail-card__content">
            <h3 className="detail-card__title">Jadwal</h3>
            <div className="detail-card__rows">
              <div className="detail-row">
                <span className="detail-row__label">Tanggal</span>
                <span className="detail-row__value">{booking.booking_date}</span>
              </div>
              <div className="detail-row">
                <span className="detail-row__label">Jam</span>
                <span className="detail-row__value">{booking.start_time} - {booking.end_time}</span>
              </div>
              <div className="detail-row">
                <span className="detail-row__label">Durasi</span>
                <span className="detail-row__value">{booking.duration_hours} Jam</span>
              </div>
            </div>
          </div>
        </div>

        <div className="detail-card">
          <div className="detail-card__icon">💰</div>
          <div className="detail-card__content">
            <h3 className="detail-card__title">Pembayaran</h3>
            <div className="detail-card__rows">
              <div className="detail-row">
                <span className="detail-row__label">Total Harga</span>
                <span className="detail-row__value detail-row__value--price">{formatCurrency(booking.price)}</span>
              </div>
              <div className="detail-row">
                <span className="detail-row__label">Dibuat</span>
                <span className="detail-row__value">{new Date(booking.created_at).toLocaleString('id-ID')}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {booking.notes && (
        <div className="booking-detail__notes">
          <h3 className="booking-detail__notes-title">📝 Catatan</h3>
          <p className="booking-detail__notes-text">{booking.notes}</p>
        </div>
      )}
    </div>
  );
};

export default BookingDetail;
