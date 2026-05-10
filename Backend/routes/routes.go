package routes

import (
	"booking-lapangan-api/handlers"

	"github.com/gofiber/fiber/v2"
)

// SetupRoutes configures all API routes
func SetupRoutes(app *fiber.App) {
	// API group
	api := app.Group("/api")

	// Booking routes
	bookings := api.Group("/bookings")
	bookings.Get("/", handlers.GetAllBookings)       // GET All Data
	bookings.Get("/:id", handlers.GetBookingByID)     // GET By ID
	bookings.Post("/", handlers.CreateBooking)        // POST - Create
	bookings.Put("/:id", handlers.UpdateBooking)      // PUT - Update
	bookings.Delete("/:id", handlers.DeleteBooking)   // DELETE - Delete
}
