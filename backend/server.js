const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

// --- DATA ---
const doctors = [
    { id: 1, name: "Dr. Ali Khan", specialization: "Heart Surgeon", fee: 2500, image: "https://cdn-icons-png.flaticon.com/512/3774/3774299.png", experience: "12 Years", rating: 4.9, about: "Heart Specialist.", patients: "1.2k+" },
    { id: 2, name: "Dr. Sara Ahmed", specialization: "Skin Specialist", fee: 1500, image: "https://cdn-icons-png.flaticon.com/512/3774/3774293.png", experience: "8 Years", rating: 4.7, about: "Dermatologist.", patients: "800+" },
    { id: 3, name: "Dr. Bilal Raza", specialization: "Dentist", fee: 1000, image: "https://cdn-icons-png.flaticon.com/512/3774/3774304.png", experience: "5 Years", rating: 4.5, about: "Dentist.", patients: "450+" },
    { id: 4, name: "Dr. Ayesha Malik", specialization: "Eye Specialist", fee: 1800, image: "https://cdn-icons-png.flaticon.com/512/3774/3774315.png", experience: "10 Years", rating: 4.8, about: "Eye Specialist.", patients: "900+" },
    { id: 5, name: "Dr. Usman Tariq", specialization: "General Physician", fee: 800, image: "https://cdn-icons-png.flaticon.com/512/3774/3774313.png", experience: "15 Years", rating: 4.6, about: "General Health.", patients: "2k+" },
    { id: 6, name: "Dr. Hina Kashif", specialization: "Skin Specialist", fee: 1600, image: "https://cdn-icons-png.flaticon.com/512/3774/3774317.png", experience: "6 Years", rating: 4.5, about: "Skin Care.", patients: "600+" },
    { id: 7, name: "Dr. Fahad Mustafa", specialization: "Dentist", fee: 1200, image: "https://cdn-icons-png.flaticon.com/512/3774/3774310.png", experience: "7 Years", rating: 4.4, about: "Dental Surgeon.", patients: "500+" },
    { id: 8, name: "Dr. Zainab Bibi", specialization: "Heart Surgeon", fee: 2700, image: "https://cdn-icons-png.flaticon.com/512/3774/3774322.png", experience: "14 Years", rating: 4.9, about: "Surgeon.", patients: "1.5k+" }
];

let bookings = [];

// --- APIs ---

// 1. GET ALL DOCTORS
app.get('/api/doctors', (req, res) => { res.json(doctors); });

// 2. SEARCH API
app.get('/api/search', (req, res) => {
    const q = req.query.q ? req.query.q.toLowerCase() : "";
    const results = doctors.filter(d => d.name.toLowerCase().includes(q) || d.specialization.toLowerCase().includes(q));
    res.json(results);
});

// 3. BOOKING API
app.post('/api/book', (req, res) => {
    const newBooking = { ...req.body, id: bookings.length + 1, status: "Confirmed", dateSaved: new Date() };
    bookings.push(newBooking);
    res.json({ success: true });
});

// 4. LOGIN API
app.post('/api/login', (req, res) => {
    const { email, password } = req.body;
    if(email === "student@gmail.com" && password === "123456") {
        res.json({ success: true, user: { name: "Student", email: email } });
    } else {
        res.status(401).json({ success: false });
    }
});

// 5. CHAT API
app.post('/api/chat', (req, res) => {
    const m = req.body.message.toLowerCase();
    let r = "Please consult a doctor.";
    if(m.includes("hello")) r = "Hello! I am your AI Assistant.";
    else if(m.includes("fever")) r = "Take rest and drink water.";
    else if(m.includes("pain")) r = "Apply ice pack or take painkiller.";
    else if(m.includes("heart")) r = "⚠️ ALERT: Chest pain is serious. Book Dr. Ali Khan!";
    res.json({ reply: r });
});

// --- 🔥 NEW: ANALYTICS API (SERVER SIDE LOGIC) ---
// s ko ye dikhana hai: "S server khud calculate kar raha hai ke kitne paise banay."
app.get('/api/analytics', (req, res) => {
    console.log("📊 Calculating Revenue...");
    
    // Logic: Loop chala kar total paisay ginna
    let totalRevenue = 0;
    bookings.forEach(booking => {
        // Doctor ka naam match karke uski fees dhundo
        const doctor = doctors.find(d => d.name === booking.doctorName);
        if(doctor) {
            totalRevenue += doctor.fee;
        }
    });

    const stats = {
        totalBookings: bookings.length,
        totalRevenue: totalRevenue,
        activeDoctors: doctors.length,
        systemStatus: "Operational 🟢"
    };

    res.json(stats);
});

app.get('/api/appointments', (req, res) => res.json(bookings));

app.listen(3000, () => console.log("🚀 Server Running (With Analytics Logic)"));