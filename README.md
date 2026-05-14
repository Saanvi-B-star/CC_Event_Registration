# NexusTech Summit 2026 — MERN Event Registration

Event registration system built with the MERN stack (MongoDB + Express + React + Node.js). Browse tracks, register, and view registrations.

## Structure
```
event/
├── backend/    Node.js + Express API (port 5005)
└── frontend/   React SPA (port 3005)
```

## Features
- Animated dark-themed landing page with 4 event tracks
- Multi-field registration form with track pre-selection from the homepage
- Admin registrations table with delete capability
- Live stats (total registrations, total tickets, active tracks)
- Glassmorphism UI with floating gradient shapes
- MongoDB Atlas-backed persistence

## Local Development

### Backend
```bash
cd backend
npm install
npm run dev       # http://localhost:5005
```

### Frontend
```bash
cd frontend
npm install
npm start         # http://localhost:3005
```

---

## AWS EC2 Deployment

### 1. Launch EC2
- AMI: Ubuntu Server 22.04 LTS
- Type: t2.micro (free tier)
- Security group: SSH (22), HTTP (80) open

### 2. MongoDB Atlas
Add EC2 public IP to Atlas → Network Access.

### 3. Install
```bash
ssh -i your-key.pem ubuntu@<EC2_IP>
sudo apt update && sudo apt upgrade -y
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs git nginx
sudo npm install -g pm2
```

### 4. Deploy
```bash
git clone <repo-url> event

# Backend
cd ~/event/backend
npm install
nano .env       # set PORT=5005 and MONGO_URI
pm2 start server.js --name event-backend
pm2 save && pm2 startup

# Frontend
cd ~/event/frontend
nano .env       # set REACT_APP_API_URL=http://<EC2_IP>/api
npm install
npm run build
```

### 5. Nginx
```bash
sudo nano /etc/nginx/sites-available/event
```
```nginx
server {
    listen 80;
    server_name _;
    root /home/ubuntu/event/frontend/build;
    index index.html;

    location / { try_files $uri /index.html; }

    location /api/ {
        proxy_pass http://localhost:5005/api/;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```
```bash
sudo ln -s /etc/nginx/sites-available/event /etc/nginx/sites-enabled/
sudo rm /etc/nginx/sites-enabled/default
sudo nginx -t && sudo systemctl restart nginx
```

Open `http://<EC2_IP>`.

---

## API Endpoints

| Method | Endpoint                       | Description                          |
|--------|--------------------------------|--------------------------------------|
| GET    | `/api/events`                  | List event tracks                    |
| GET    | `/api/events/:id`              | One event                            |
| GET    | `/api/registrations`           | List registrations                   |
| POST   | `/api/registrations`           | Create a registration                |
| DELETE | `/api/registrations/:id`       | Delete a registration                |
| GET    | `/api/health`                  | Health check                         |

## Registration Schema
```js
{
  fullName: String (required),
  email: String (required),
  phone: String (required),
  tickets: Number (1-10, required),
  eventTrack: String (required),
  dietaryPreference: String,
  registrationDate: Date
}
```
