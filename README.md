# Event Management System

A starter full-stack Event Management System built with:
- Java 17, Spring Boot 3.5.3, Spring Data JPA, Validation
- MySQL
- React + Vite

## Features
- Dashboard with event counts and participant counts
- Create, view, update, and delete events
- Create and list venues
- Create and list participants
- Create and list event bookings
- REST APIs with basic validation

## Requirements
- JDK 17 or newer
- Maven 3.9+ (or open the backend folder in IntelliJ IDEA)
- MySQL 8+
- Node.js 20+

## 1. Create the database
Run this in MySQL:
```sql
CREATE DATABASE event_management;
```

## 2. Configure the backend
Open `backend/src/main/resources/application.properties`.
Set your MySQL username and password, or set environment variables:
- `DB_USERNAME` (default: root)
- `DB_PASSWORD` (default: empty)

## 3. Run the backend
From the `backend` folder:
```bash
mvn spring-boot:run
```
Backend: http://localhost:8080

## 4. Run the frontend
Open a second terminal:
```bash
cd frontend
npm install
npm run dev
```
Frontend: http://localhost:5173

## Main API endpoints
- `GET /api/events`
- `GET /api/events/{id}`
- `POST /api/events`
- `PUT /api/events/{id}`
- `DELETE /api/events/{id}`
- `GET /api/venues`, `POST /api/venues`
- `GET /api/participants`, `POST /api/participants`
- `GET /api/bookings`, `POST /api/bookings`
- `GET /api/dashboard`

## Example event JSON
```json
{
  "name": "Java Developer Meetup",
  "description": "A meetup for Java developers",
  "eventDate": "2027-01-20",
  "startTime": "10:00",
  "endTime": "16:00",
  "location": "Pune",
  "capacity": 100,
  "venueId": 1
}
```

## Notes
This is a learning/portfolio starter, not a production-ready ticketing platform.
Authentication, payment gateway integration, email notifications, image uploads,
advanced booking rules, and centralized exception handling can be added later.
