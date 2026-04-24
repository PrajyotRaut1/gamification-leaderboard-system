#  Gamification Leaderboard System

A full-stack web application built using **Spring Boot + React** that implements a gamification system with **user roles, quizzes, points, and leaderboard ranking**.

---

## Features

### User Module

* User Registration & Login (JWT Authentication)
* Role-based access (USER / ADMIN)
* View leaderboard and participate in quizzes

---

### Developer Quiz System

* Category-based quizzes:

  * Java
  * React
  * JavaScript
  * HTML
  * CSS
* 25+ questions per category (stored in database)
* Interactive quiz UI with option selection
* Score calculation and submission

---

### Points System

* Points awarded based on quiz performance
* Percentage-based scoring logic:

| Accuracy  | Points |
| --------- | ------ |
| ≥ 80%     | +20    |
| 50% – 79% | +10    |
| 1% – 49%  | +5     |
| 0%        | 0      |

---

### Leaderboard

*  Top 5 users display
*  Full leaderboard ranking
* Real-time updates after quiz/points

---

### Admin Features

* Add/update user points
* Reset all user points
* View leaderboard and top users

---

##  Tech Stack

### Backend

* Spring Boot
* Spring Security + JWT
* Spring Data JPA (Hibernate)
* MySQL

### Frontend

* React.js
* Axios
* React Router

---

##  Project Structure

### Backend

backend/
├── controller
├── service
├── repository
├── entity
├── dto
├── security
├── config

### Frontend

frontend/
├── api
├── components
├── pages
├── App.js

---

##  Authentication

* JWT-based authentication
* Token stored in localStorage
* Role-based authorization

---

##  API Endpoints

### Auth

* POST /auth/register
* POST /auth/login

### User

* GET /user/leaderboard
* GET /user/top5
* GET /user/quiz/{category}
* POST /user/submitQuiz

### Admin

* POST /admin/addPoints/{userId}
* POST /admin/reset

---

##  Setup Instructions

### Backend

1. Open backend project in IDE
2. Configure MySQL in `application.properties`
3. Run Spring Boot application

---

### Frontend

```bash
npm install
npm start
```

---

##  Testing

Swagger UI available at:
http://localhost:8080/swagger-ui/index.html

---



## Future Enhancements

*  Quiz timer
*  Badge system
*  Analytics dashboard
*  Search & filter users

---

## Author

**Prajyot Raut**

---

## Conclusion

This project demonstrates:

* Full-stack development
* Secure authentication
* Scalable architecture
* Real-world gamification logic

---
