package validators

import (
	"fmt"
	"regexp"
	"strings"

	"booking-lapangan-api/models"
)

// ValidationError holds field-level validation errors
type ValidationError struct {
	Field   string `json:"field"`
	Message string `json:"message"`
}

// ValidateBooking validates booking input data
func ValidateBooking(booking *models.Booking) []ValidationError {
	var errors []ValidationError

	// Required field: CustomerName
	if strings.TrimSpace(booking.CustomerName) == "" {
		errors = append(errors, ValidationError{
			Field:   "customer_name",
			Message: "Nama pelanggan wajib diisi",
		})
	} else if len(booking.CustomerName) < 3 {
		errors = append(errors, ValidationError{
			Field:   "customer_name",
			Message: "Nama pelanggan minimal 3 karakter",
		})
	} else if len(booking.CustomerName) > 100 {
		errors = append(errors, ValidationError{
			Field:   "customer_name",
			Message: "Nama pelanggan maksimal 100 karakter",
		})
	}

	// Required field: Email with format validation
	if strings.TrimSpace(booking.Email) == "" {
		errors = append(errors, ValidationError{
			Field:   "email",
			Message: "Email wajib diisi",
		})
	} else {
		emailRegex := regexp.MustCompile(`^[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}$`)
		if !emailRegex.MatchString(booking.Email) {
			errors = append(errors, ValidationError{
				Field:   "email",
				Message: "Format email tidak valid",
			})
		}
	}

	// Phone validation (optional but if provided must be valid)
	if booking.Phone != "" {
		phoneRegex := regexp.MustCompile(`^[0-9+\-\s()]{8,20}$`)
		if !phoneRegex.MatchString(booking.Phone) {
			errors = append(errors, ValidationError{
				Field:   "phone",
				Message: "Format nomor telepon tidak valid (8-20 karakter, hanya angka dan simbol +-()",
			})
		}
	}

	// Required field: CourtName
	if strings.TrimSpace(booking.CourtName) == "" {
		errors = append(errors, ValidationError{
			Field:   "court_name",
			Message: "Nama lapangan wajib diisi",
		})
	} else if len(booking.CourtName) > 50 {
		errors = append(errors, ValidationError{
			Field:   "court_name",
			Message: "Nama lapangan maksimal 50 karakter",
		})
	}

	// Required field: SportType
	validSports := []string{"Futsal", "Badminton", "Basketball", "Volleyball", "Tennis", "Table Tennis"}
	if strings.TrimSpace(booking.SportType) == "" {
		errors = append(errors, ValidationError{
			Field:   "sport_type",
			Message: "Jenis olahraga wajib diisi",
		})
	} else {
		isValid := false
		for _, sport := range validSports {
			if strings.EqualFold(booking.SportType, sport) {
				isValid = true
				break
			}
		}
		if !isValid {
			errors = append(errors, ValidationError{
				Field:   "sport_type",
				Message: fmt.Sprintf("Jenis olahraga harus salah satu dari: %s", strings.Join(validSports, ", ")),
			})
		}
	}

	// Required field: BookingDate
	if strings.TrimSpace(booking.BookingDate) == "" {
		errors = append(errors, ValidationError{
			Field:   "booking_date",
			Message: "Tanggal booking wajib diisi",
		})
	} else {
		dateRegex := regexp.MustCompile(`^\d{4}-\d{2}-\d{2}$`)
		if !dateRegex.MatchString(booking.BookingDate) {
			errors = append(errors, ValidationError{
				Field:   "booking_date",
				Message: "Format tanggal harus YYYY-MM-DD",
			})
		}
	}

	// Required field: StartTime
	if strings.TrimSpace(booking.StartTime) == "" {
		errors = append(errors, ValidationError{
			Field:   "start_time",
			Message: "Jam mulai wajib diisi",
		})
	} else {
		timeRegex := regexp.MustCompile(`^\d{2}:\d{2}(:\d{2})?$`)
		if !timeRegex.MatchString(booking.StartTime) {
			errors = append(errors, ValidationError{
				Field:   "start_time",
				Message: "Format jam mulai harus HH:MM atau HH:MM:SS",
			})
		}
	}

	// Required field: EndTime
	if strings.TrimSpace(booking.EndTime) == "" {
		errors = append(errors, ValidationError{
			Field:   "end_time",
			Message: "Jam selesai wajib diisi",
		})
	} else {
		timeRegex := regexp.MustCompile(`^\d{2}:\d{2}(:\d{2})?$`)
		if !timeRegex.MatchString(booking.EndTime) {
			errors = append(errors, ValidationError{
				Field:   "end_time",
				Message: "Format jam selesai harus HH:MM atau HH:MM:SS",
			})
		}
	}

	// DurationHours must be positive
	if booking.DurationHours <= 0 {
		errors = append(errors, ValidationError{
			Field:   "duration_hours",
			Message: "Durasi sewa harus lebih dari 0 jam",
		})
	} else if booking.DurationHours > 12 {
		errors = append(errors, ValidationError{
			Field:   "duration_hours",
			Message: "Durasi sewa maksimal 12 jam",
		})
	}

	// Price must be non-negative
	if booking.Price < 0 {
		errors = append(errors, ValidationError{
			Field:   "price",
			Message: "Harga tidak boleh negatif",
		})
	}

	// Status validation
	validStatuses := []string{"Confirmed", "Pending", "Cancelled"}
	if booking.Status != "" {
		isValid := false
		for _, status := range validStatuses {
			if strings.EqualFold(booking.Status, status) {
				isValid = true
				break
			}
		}
		if !isValid {
			errors = append(errors, ValidationError{
				Field:   "status",
				Message: fmt.Sprintf("Status harus salah satu dari: %s", strings.Join(validStatuses, ", ")),
			})
		}
	}

	// Notes max length
	if len(booking.Notes) > 500 {
		errors = append(errors, ValidationError{
			Field:   "notes",
			Message: "Catatan maksimal 500 karakter",
		})
	}

	return errors
}
