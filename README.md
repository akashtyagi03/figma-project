# React Assignment Submission

Responsive React page built as part of the internship assignment.

## Tech Stack

- React
- Vite
- CSS

## Local Development

1. Install dependencies:

	npm install

2. Start dev server:

	npm run dev

3. Build production bundle:

	npm run build

## Docker Setup (Submission Requirement)

This project includes a working Docker setup with multi-stage build and Nginx serving static assets.

### Run with Docker

1. Build and start container:

	docker compose up --build

2. Open in browser:

	http://localhost:8080

### Run with Docker (without Compose)

1. Build image:

	docker build -t react-assignment .

2. Start container:

	docker run -p 8080:80 react-assignment
