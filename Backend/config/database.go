package config

import (
    "fmt"
    "log"

    "gorm.io/driver/postgres"
    "gorm.io/gorm"
)

var DB *gorm.DB

func ConnectDatabase() {

    dsn := "host=aws-0-ap-southeast-1.pooler.supabase.com user=postgres.xvpusjrrnyogbidfqbfs password=Baihaqi12345! dbname=postgres port=6543 sslmode=require"

    var err error

    DB, err = gorm.Open(postgres.Open(dsn), &gorm.Config{})

    if err != nil {
        log.Fatal("Failed to connect database: ", err)
    }

    fmt.Println("Database connected successfully!")
}