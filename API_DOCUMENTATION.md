# Movie Streaming API Documentation

## Overview

This is a NestJS backend API for a movie and series streaming application. The API provides endpoints for managing movies, series, users, and search functionality.

## Base URL

```
http://localhost:3000
```

## Authentication

This API uses JWT authentication. To access protected endpoints, you need to include a valid JWT in the `Authorization` header as a bearer token.

### Register a new user

`POST /auth/register`

**Request Body:**

```json
{
  "username": "testuser",
  "email": "testuser@example.com",
  "password": "password123"
}
```

**Response:**

```json
{
  "accessToken": "...",
  "refreshToken": "..."
}
```

### Log in

`POST /auth/login`

**Request Body:**

```json
{
  "email": "testuser@example.com",
  "password": "password123"
}
```

**Response:**

```json
{
  "accessToken": "...",
  "refreshToken": "..."
}
```

## Endpoints

### Movies

#### GET /movies

Get a paginated list of movies.

#### POST /movies

Create a new movie (Admin only).

**Request Body:**

```json
{
  "title": "My Awesome Movie",
  "description": "This is a great movie.",
  "releaseDate": "2024-01-01",
  "posterPath": "/images/movies/my-awesome-movie.jpg",
  "backdropPath": "/images/movies/my-awesome-movie-backdrop.jpg",
  "streamingSources": [
    {
      "quality": "1080p",
      "format": "mp4",
      "language": "en",
      "audioType": "stereo",
      "url": "https://example.com/movie.mp4"
    }
  ]
}
```

## Setup Instructions

1.  Install dependencies:
    ```bash
    npm install
    ```
2.  Create a `.env` file and copy the contents of `.env.example`.
3.  Start the application with Docker:
    ```bash
    docker-compose up
    ```

## Swagger Documentation

Once the server is running, you can access the interactive API documentation at:

```
http://localhost:3000/api
```
