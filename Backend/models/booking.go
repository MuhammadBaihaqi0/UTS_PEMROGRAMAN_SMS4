package models

import (
	"time"
)

// Booking represents a sports court booking
type Booking struct {
	ID            uint      `json:"id" gorm:"primaryKey;autoIncrement"`
	CustomerName  string    `json:"customer_name" gorm:"type:varchar(100);not null"`
	Email         string    `json:"email" gorm:"type:varchar(100);not null"`
	Phone         string    `json:"phone" gorm:"type:varchar(20)"`
	CourtName     string    `json:"court_name" gorm:"type:varchar(50);not null"`
	SportType     string    `json:"sport_type" gorm:"type:varchar(30);not null"`
	BookingDate   string    `json:"booking_date" gorm:"type:date;not null"`
	StartTime     string    `json:"start_time" gorm:"type:time;not null"`
	EndTime       string    `json:"end_time" gorm:"type:time;not null"`
	DurationHours int       `json:"duration_hours" gorm:"not null"`
	Price         float64   `json:"price" gorm:"type:decimal(10,2);not null"`
	Status        string    `json:"status" gorm:"type:varchar(20);not null;default:'Pending'"`
	Notes         string    `json:"notes" gorm:"type:text"`
	CreatedAt     time.Time `json:"created_at" gorm:"autoCreateTime"`
}

// TableName overrides the table name used by Booking to `bookings`
func (Booking) TableName() string {
	return "bookings"
}
