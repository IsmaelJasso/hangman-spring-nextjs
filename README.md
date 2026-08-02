# Full-Stack Hangman (Spanish Edition)

A full-stack, containerized web application that serves a Spanish-language Hangman game. 

Currently in development, this project demonstrates a decoupled architecture where a Next.js frontend interacts with a Spring Boot REST API, all orchestrated via Docker. 

## Tech Stack
* **Frontend:** Next.js, React, TypeScript
* **Backend:** Java, Spring Boot, Maven
* **Database:** MySQL
* **Infrastructure:** Docker, Docker Compose

## Current Features
* **Automated Database Seeding:** On startup, the Spring Boot backend automatically parses a local `SpanishWords.txt` file and populates the MySQL database with valid, length-filtered words.
* **RESTful API & Server Routes:** The Spring Boot API exposes a `/api/words/random` endpoint. The Next.js frontend utilizes a Server Route (`/app/api/words/random/route.ts`) to securely bridge requests across the internal Docker network.
* **Production-Ready Containerization:** The entire application stack (UI, API, and Database) runs in isolated Docker containers. The frontend runs an optimized Next.js production build (`next build && next start`) bound to all network interfaces (`0.0.0.0`).
* **Multi-Device / Mobile Play:** Because the UI is bound to `0.0.0.0` and uses relative API routing, any tablet, smartphone, or desktop connected to the same local Wi-Fi network can play the game without cross-origin or proxy errors.
* **CORS Configuration:** Securely handles cross-origin requests and network tunneling between the Next.js client and the Spring Boot server.


## How to Run Locally

You don't need Node or Java installed on your machine to run this—just Docker. The multi-stage Docker build will automatically download dependencies and compile the backend for you.

1. Clone the repository.
2. In the root directory, copy the `.env.example` file to a new file named `.env` and add your secure local MySQL password.
3. Run the following command from the root directory to build and start the entire application stack (Database, Spring Boot API, and Next.js UI):
   ```bash
   docker compose up --build -d
   
API random word: http://localhost:8080/api/words/random

Game: http://localhost:3000

Or if running on a different device access your IP adress and just add :3000 at the end