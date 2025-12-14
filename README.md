# Simple Node.js Docker App

This is a simple Node.js application using Express, designed to be run in a Docker container.

## Features

- Simple Express server serving a welcome message.
- Fully containerized environment using Docker.

## Prerequisites

- [Docker](https://www.docker.com/) installed on your machine.
- [Node.js](https://nodejs.org/) (optional, if running locally without Docker).

## Getting Started

### Running with Docker

1. **Build the Docker image:**
   ```bash
   docker build -t my-node-app .
   ```

2. **Run the container:**
   Map port 3000 of the container to port 3000 on your host.
   ```bash
   docker run -p 3000:3000 my-node-app
   ```

3. **Access the application:**
   Open your web browser and navigate to:
   [http://localhost:3000](http://localhost:3000)

   You should see the message: "Welcom to my awesome app!"

### Running Locally (without Docker)

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the server:**
   ```bash
   node src/server.js
   ```

## Project Structure

- **src/server.js**: The main application entry point.
- **Dockerfile**: Instructions for building the Docker image.
- **package.json**: Defines project dependencies (Express.js).
