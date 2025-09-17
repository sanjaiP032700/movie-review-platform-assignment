# Movie Review Platform - Backend

## Overview
This is the backend for the Movie Review Platform, built using Node.js and Express. It provides RESTful APIs for managing movie reviews.

## Features
- Submit movie reviews
- Retrieve reviews for specific movies
- MongoDB integration for data storage

## Getting Started

### Prerequisites
- Node.js
- MongoDB

### Installation
1. Clone the repository:
   ```
   git clone <repository-url>
   ```
2. Navigate to the backend directory:
   ```
   cd movie-review-platform/backend
   ```
3. Install dependencies:
   ```
   npm install
   ```

### Configuration
Create a `.env` file in the backend directory and add your environment variables:
```
DATABASE_URL=<your_mongodb_connection_string>
SECRET_KEY=<your_secret_key>
```

### Running the Application
To start the server, run:
```
npm start
```
For development mode with auto-reload, use:
```
npm run dev
```

### API Endpoints
- `POST /reviews` - Submit a new review
- `GET /reviews/:movieId` - Get reviews for a specific movie

## Contributing
Contributions are welcome! Please open an issue or submit a pull request for any improvements or bug fixes.

## License
This project is licensed under the ISC License.