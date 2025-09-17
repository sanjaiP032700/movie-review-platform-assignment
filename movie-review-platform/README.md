# Movie Review Platform

## Overview
This project is a movie review platform that allows users to submit and read reviews for various movies. It consists of a Node.js backend using Express and a React frontend.

## Project Structure
The project is divided into two main parts: the backend and the frontend.

### Backend
- **Location**: `backend/`
- **Technologies**: Node.js, Express, MongoDB
- **Key Files**:
  - `src/app.js`: Entry point of the backend application.
  - `src/controllers/reviewController.js`: Handles review-related operations.
  - `src/models/reviewModel.js`: Defines the Review model schema for MongoDB.
  - `src/routes/reviewRoutes.js`: Maps HTTP requests to controller functions.
  - `src/config/db.js`: Manages database connection setup.
  - `package.json`: Lists dependencies and scripts.
  - `.env`: Contains environment variables.

### Frontend
- **Location**: `frontend/`
- **Technologies**: React
- **Key Files**:
  - `public/index.html`: Main HTML file for the React application.
  - `src/App.js`: Main component that sets up routing.
  - `src/components/ReviewCard.js`: Displays individual movie reviews.
  - `src/pages/HomePage.js`: Renders the home page with featured movies.
  - `src/pages/ReviewPage.js`: Displays details of a specific movie.
  - `src/services/api.js`: Handles API calls to the backend.
  - `package.json`: Lists dependencies and scripts.
  - `.env`: Contains environment variables.

## Getting Started

### Prerequisites
- Node.js
- MongoDB

### Installation
1. Clone the repository:
   ```
   git clone <repository-url>
   ```
2. Navigate to the backend directory and install dependencies:
   ```
   cd backend
   npm install
   ```
3. Set up your environment variables in the `.env` file.
4. Navigate to the frontend directory and install dependencies:
   ```
   cd ../frontend
   npm install
   ```

### Running the Application
- To start the backend server:
  ```
  cd backend
  npm start
  ```
- To start the frontend application:
  ```
  cd frontend
  npm start
  ```

## Contributing
Contributions are welcome! Please open an issue or submit a pull request for any improvements or features.

## License
This project is licensed under the ISC License.