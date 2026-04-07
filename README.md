# 🏛️ Karnavati Event Arena

A full-stack web application for managing event registrations for college fests — including Tech events, Cultural shows, Game Nights, Workshops, and Stalls.

---

## 📸 Features

- 🎪 **Event Listings** — Browse all events with category filters (Tech, Culture, Gaming, Stalls, Workshops)
- ✍️ **Registration Modal** — Register directly from the event listing page
- 📊 **Admin Dashboard** — View all registrations, stats, revenue, and delete entries
- 🎨 **5 Themes** — Light, Dark, Tech, Culture, and Game themes
- 💾 **CSV Storage** — Lightweight persistent storage using a local CSV file
- 🔔 **Toast Notifications** — Real-time success/error feedback

---

## 🗂️ Project Structure

```
karnavati-event-arena/
│
├── app.py                  # Flask backend (API + page routes)
├── data.csv                # Auto-generated registration data store
│
├── templates/
│   ├── index.html          # Events listing page
│   ├── dashboard.html      # Admin dashboard
│   └── register.html       # Standalone registration page
│
└── static/
    └── assets/
        ├── style.css       # Global styles + themes
        └── shared.js       # Shared JS (events data, theme, toast)
```

---

## 🚀 Getting Started

### Prerequisites

- Python 3.8+
- pip

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/your-username/karnavati-event-arena.git
cd karnavati-event-arena

# 2. Install dependencies
pip install flask flask-cors

# 3. Run the server
python app.py
```

The app will start at **http://localhost:8080**

---

## 🌐 Pages

| Route        | Description                        |
|--------------|------------------------------------|
| `/`          | Events listing with registration   |
| `/dashboard` | Admin dashboard with all entries   |
| `/register`  | Standalone registration form       |

---

## 🔌 API Endpoints

### `POST /api/register`
Register a participant for an event.

**Request Body (JSON):**
```json
{
  "name": "Riya Shah",
  "email": "riya@example.com",
  "phone": "9876543210",
  "dept": "Computer Science",
  "year": "2nd Year",
  "event": "Hackathon 3.0",
  "fee": 150
}
```

**Response:**
```json
{ "message": "Registration successful" }
```

---

### `GET /api/registrations`
Returns all registrations.

**Response:**
```json
[
  {
    "id": "1712345678",
    "name": "Riya Shah",
    "email": "riya@example.com",
    "phone": "9876543210",
    "department": "Computer Science",
    "year": "2nd Year",
    "event": "Hackathon 3.0",
    "fee": "150",
    "time": "2025-04-07 10:30:00"
  }
]
```

---

### `DELETE /api/delete/<id>`
Delete a registration by ID.

**Response:**
```json
{ "message": "Deleted successfully" }
```

---

## 🎨 Themes

Switch between themes using the top bar buttons. Theme preference is saved in `localStorage`.

| Theme   | Description                    |
|---------|--------------------------------|
| ☀️ Light   | Clean white default            |
| 🌙 Dark    | Dark mode for low-light use    |
| ⚡ Tech    | Blue/cyan tech aesthetic       |
| 🎨 Culture | Warm purple/pink cultural vibe |
| 🎮 Game    | Neon green gaming style        |

---

## 📦 Tech Stack

| Layer     | Technology         |
|-----------|--------------------|
| Backend   | Python / Flask     |
| Frontend  | HTML, CSS, Vanilla JS |
| Storage   | CSV (via Python's `csv` module) |
| CORS      | flask-cors         |

---

## 📋 Data Storage

Registrations are stored in `data.csv` (auto-created on first run) with the following columns:

```
id, name, email, phone, department, year, event, fee, time
```

> ⚠️ This is a lightweight setup suitable for demos and small-scale events. For production use, consider replacing CSV storage with a proper database (SQLite, PostgreSQL, etc.).

---

## 🛠️ Development Notes

- **No database required** — data is stored directly in `data.csv`
- **CORS enabled** — safe for local development with separate frontend
- **Debug mode is ON** by default (`debug=True`) — disable in production
- The `shared.js` file contains the master `events` array used by all pages

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

> Built with ❤️ for Karnavati University college fests.
