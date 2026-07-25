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
* **RESTful API:** Exposes a `/api/words/random` endpoint that serves serialized JSON word entities to the client.
* **Containerized Environment:** The entire application stack (UI, API, and Database) runs in isolated Docker containers, communicating across a custom Docker network.
* **CORS Configuration:** Securely handles cross-origin requests between the Next.js client and the Spring Boot server.

## How to Run Locally

You don't need Node or Java installed on your machine to run this—just Docker.

1. Clone the repository.
2. Navigate to the `hangman-api` directory.
3. Copy `.env.example` to a new file named `.env` and add your secure local MySQL password.
4. Run the following command to build and start the entire application stack (Database, Spring Boot API, and Next.js UI):
   ```bash
   docker-compose up --build -d
   
API random word: http://localhost:8080/api/words/random

Game: http://localhost:3000