const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "mrv@060",
    database: "hotel_db2"
});

db.connect(err => {
    if(err) throw err;
    console.log("MySQL Connected");
});

// Get hotels
app.get("/hotels", (req, res) => {
    db.query("SELECT * FROM hotels", (err, result) => {
        if(err) throw err;
        res.json(result);
    });
});

// Book room
app.post("/book", (req, res) => {

    const { customer_name, hotel_id, rooms_booked } = req.body;

    db.query(
        "INSERT INTO bookings(customer_name,hotel_id,rooms_booked,booking_date) VALUES(?,?,?,CURDATE())",
        [customer_name, hotel_id, rooms_booked],
        (err) => {

            if(err) throw err;

            db.query(
                "UPDATE hotels SET available_rooms = available_rooms - ? WHERE id=?",
                [rooms_booked, hotel_id]
            );

            res.send("Booking Successful");
        }
    );
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});