package handlers

import (
	"booking-lapangan-api/config"
	"booking-lapangan-api/models"
	"booking-lapangan-api/validators"

	"github.com/gofiber/fiber/v2"
)

// GetAllBookings retrieves all bookings
func GetAllBookings(c *fiber.Ctx) error {
	var bookings []models.Booking

	result := config.DB.Order("id ASC").Find(&bookings)
	if result.Error != nil {
		return c.Status(fiber.StatusInternalServerError).JSON(fiber.Map{
			"status":  "error",
			"message": "Gagal mengambil data booking",
			"error":   result.Error.Error(),
		})
	}

	return c.Status(fiber.StatusOK).JSON(fiber.Map{
		"status":  "success",
		"message": "Data booking berhasil diambil",
		"count":   len(bookings),
		"data":    bookings,
	})
}

// GetBookingByID retrieves a booking by its ID
func GetBookingByID(c *fiber.Ctx) error {
	id := c.Params("id")
	var booking models.Booking

	result := config.DB.First(&booking, id)
	if result.Error != nil {
		return c.Status(fiber.StatusNotFound).JSON(fiber.Map{
			"status":  "error",
			"message": "Booking tidak ditemukan",
			"error":   "Booking dengan ID " + id + " tidak ada",
		})
	}

	return c.Status(fiber.StatusOK).JSON(fiber.Map{
		"status":  "success",
		"message": "Data booking berhasil diambil",
		"data":    booking,
	})
}

// CreateBooking creates a new booking
func CreateBooking(c *fiber.Ctx) error {
	var booking models.Booking

	if err := c.BodyParser(&booking); err != nil {
		return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{
			"status":  "error",
			"message": "Format data tidak valid",
			"error":   err.Error(),
		})
	}

	// Validate input
	validationErrors := validators.ValidateBooking(&booking)
	if len(validationErrors) > 0 {
		return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{
			"status":  "error",
			"message": "Validasi gagal",
			"errors":  validationErrors,
		})
	}

	// Set default status if empty
	if booking.Status == "" {
		booking.Status = "Pending"
	}

	result := config.DB.Create(&booking)
	if result.Error != nil {
		return c.Status(fiber.StatusInternalServerError).JSON(fiber.Map{
			"status":  "error",
			"message": "Gagal membuat booking",
			"error":   result.Error.Error(),
		})
	}

	return c.Status(fiber.StatusCreated).JSON(fiber.Map{
		"status":  "success",
		"message": "Booking berhasil dibuat",
		"data":    booking,
	})
}

// UpdateBooking updates a booking by ID
func UpdateBooking(c *fiber.Ctx) error {
	id := c.Params("id")
	var booking models.Booking

	// Check if booking exists
	result := config.DB.First(&booking, id)
	if result.Error != nil {
		return c.Status(fiber.StatusNotFound).JSON(fiber.Map{
			"status":  "error",
			"message": "Booking tidak ditemukan",
			"error":   "Booking dengan ID " + id + " tidak ada",
		})
	}

	// Parse updated data
	var updatedBooking models.Booking
	if err := c.BodyParser(&updatedBooking); err != nil {
		return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{
			"status":  "error",
			"message": "Format data tidak valid",
			"error":   err.Error(),
		})
	}

	// Validate input
	validationErrors := validators.ValidateBooking(&updatedBooking)
	if len(validationErrors) > 0 {
		return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{
			"status":  "error",
			"message": "Validasi gagal",
			"errors":  validationErrors,
		})
	}

	// Update fields
	booking.CustomerName = updatedBooking.CustomerName
	booking.Email = updatedBooking.Email
	booking.Phone = updatedBooking.Phone
	booking.CourtName = updatedBooking.CourtName
	booking.SportType = updatedBooking.SportType
	booking.BookingDate = updatedBooking.BookingDate
	booking.StartTime = updatedBooking.StartTime
	booking.EndTime = updatedBooking.EndTime
	booking.DurationHours = updatedBooking.DurationHours
	booking.Price = updatedBooking.Price
	booking.Status = updatedBooking.Status
	booking.Notes = updatedBooking.Notes

	config.DB.Save(&booking)

	return c.Status(fiber.StatusOK).JSON(fiber.Map{
		"status":  "success",
		"message": "Booking berhasil diperbarui",
		"data":    booking,
	})
}

// DeleteBooking deletes a booking by ID
func DeleteBooking(c *fiber.Ctx) error {
	id := c.Params("id")
	var booking models.Booking

	// Check if booking exists
	result := config.DB.First(&booking, id)
	if result.Error != nil {
		return c.Status(fiber.StatusNotFound).JSON(fiber.Map{
			"status":  "error",
			"message": "Booking tidak ditemukan",
			"error":   "Booking dengan ID " + id + " tidak ada",
		})
	}

	config.DB.Delete(&booking)

	return c.Status(fiber.StatusOK).JSON(fiber.Map{
		"status":  "success",
		"message": "Booking berhasil dihapus",
		"data":    booking,
	})
}
