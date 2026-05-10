package main

import (
	"fmt"
	"log"

	"booking-lapangan-api/config"
	"booking-lapangan-api/middleware"
	"booking-lapangan-api/models"
	"booking-lapangan-api/routes"
	"booking-lapangan-api/seeders"

	"github.com/gofiber/fiber/v2"
)

func main() {
	// Connect to database
	config.ConnectDatabase()

	// Auto migrate
	config.DB.AutoMigrate(&models.Booking{})
	fmt.Println("Database migrated successfully!")

	// Seed data
	seeders.SeedBookings()

	// Create Fiber app
	app := fiber.New(fiber.Config{
		AppName: "Booking Lapangan Olahraga API v1.0",
	})

	// Setup middleware
	middleware.SetupCORS(app)
	middleware.SetupLogger(app)

	// Root route
	app.Get("/", func(c *fiber.Ctx) error {
		return c.JSON(fiber.Map{
			"status":  "success",
			"message": "Booking Lapangan Olahraga API",
			"version": "1.0.0",
		})
	})

	// Setup routes
	routes.SetupRoutes(app)

	// Start server
	port := ":3000"
	fmt.Printf("Server running on http://localhost%s\n", port)
	log.Fatal(app.Listen(port))
}
