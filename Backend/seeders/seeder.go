package seeders

import (
	"fmt"
	"log"

	"booking-lapangan-api/config"
	"booking-lapangan-api/models"
)

func SeedBookings() {
	var count int64
	config.DB.Model(&models.Booking{}).Count(&count)
	if count > 0 {
		fmt.Printf("Database sudah memiliki %d data, skip seeding.\n", count)
		return
	}

	bookings := []models.Booking{
		{CustomerName: "Ahmad Rizky", Email: "ahmad.rizky@gmail.com", Phone: "081234567890", CourtName: "Lapangan Futsal A", SportType: "Futsal", BookingDate: "2026-05-10", StartTime: "08:00", EndTime: "10:00", DurationHours: 2, Price: 200000, Status: "Confirmed", Notes: "Latihan rutin tim"},
		{CustomerName: "Budi Santoso", Email: "budi.santoso@yahoo.com", Phone: "082345678901", CourtName: "Lapangan Badminton 1", SportType: "Badminton", BookingDate: "2026-05-10", StartTime: "10:00", EndTime: "12:00", DurationHours: 2, Price: 100000, Status: "Confirmed", Notes: "Main ganda campuran"},
		{CustomerName: "Citra Dewi", Email: "citra.dewi@outlook.com", Phone: "083456789012", CourtName: "Lapangan Basketball Indoor", SportType: "Basketball", BookingDate: "2026-05-11", StartTime: "14:00", EndTime: "16:00", DurationHours: 2, Price: 250000, Status: "Pending", Notes: "Latihan turnamen kampus"},
		{CustomerName: "Dian Permata", Email: "dian.permata@gmail.com", Phone: "084567890123", CourtName: "Lapangan Tennis Outdoor", SportType: "Tennis", BookingDate: "2026-05-11", StartTime: "07:00", EndTime: "09:00", DurationHours: 2, Price: 150000, Status: "Confirmed", Notes: "Latihan pagi"},
		{CustomerName: "Eko Prasetyo", Email: "eko.prasetyo@gmail.com", Phone: "085678901234", CourtName: "Lapangan Volleyball A", SportType: "Volleyball", BookingDate: "2026-05-12", StartTime: "16:00", EndTime: "18:00", DurationHours: 2, Price: 180000, Status: "Confirmed", Notes: "Sparing antar RT"},
		{CustomerName: "Farah Amelia", Email: "farah.amelia@hotmail.com", Phone: "086789012345", CourtName: "Lapangan Futsal B", SportType: "Futsal", BookingDate: "2026-05-12", StartTime: "19:00", EndTime: "21:00", DurationHours: 2, Price: 250000, Status: "Pending", Notes: "Fun match malam"},
		{CustomerName: "Gunawan Wijaya", Email: "gunawan.w@gmail.com", Phone: "087890123456", CourtName: "Lapangan Badminton 2", SportType: "Badminton", BookingDate: "2026-05-13", StartTime: "09:00", EndTime: "11:00", DurationHours: 2, Price: 100000, Status: "Cancelled", Notes: "Dibatalkan karena hujan"},
		{CustomerName: "Hana Safitri", Email: "hana.safitri@gmail.com", Phone: "088901234567", CourtName: "Meja Tenis Indoor 1", SportType: "Table Tennis", BookingDate: "2026-05-13", StartTime: "13:00", EndTime: "15:00", DurationHours: 2, Price: 80000, Status: "Confirmed", Notes: "Latihan klub tenis meja"},
		{CustomerName: "Irfan Maulana", Email: "irfan.maulana@gmail.com", Phone: "089012345678", CourtName: "Lapangan Futsal A", SportType: "Futsal", BookingDate: "2026-05-14", StartTime: "20:00", EndTime: "22:00", DurationHours: 2, Price: 250000, Status: "Pending", Notes: "Kompetisi internal"},
		{CustomerName: "Jessica Tanaka", Email: "jessica.tanaka@gmail.com", Phone: "081123456789", CourtName: "Lapangan Basketball Indoor", SportType: "Basketball", BookingDate: "2026-05-14", StartTime: "15:00", EndTime: "18:00", DurationHours: 3, Price: 375000, Status: "Confirmed", Notes: "Latihan basket putri"},
	}

	for _, b := range bookings {
		if result := config.DB.Create(&b); result.Error != nil {
			log.Printf("Gagal seed %s: %v\n", b.CustomerName, result.Error)
		}
	}
	fmt.Println("Seeding 10 data booking berhasil!")
}
