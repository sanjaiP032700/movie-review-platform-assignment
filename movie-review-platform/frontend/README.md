# Movie Review Platform

This project is a movie review platform that consists of a React frontend and a Node.js backend. The application allows users to submit reviews for movies and view reviews submitted by others.

## Project Structure

The project is organized into two main directories: `frontend` and `backend`.

### Frontend

- **Public**
  - `index.html`: The main HTML file for the React application.

- **Src**
  - `App.js`: The main component that sets up routing and renders the application.
  - **Components**
    - `ReviewCard.js`: Displays individual movie reviews.
  - **Pages**
    - `HomePage.js`: Renders the home page with featured movies.
    - `ReviewPage.js`: Displays details of a specific movie and its reviews.
  - **Services**
    - `api.js`: Contains functions for making API calls to the backend.

- **package.json**: Configuration file for npm, listing dependencies and scripts.
- **.env**: Contains environment variables for the frontend application.
- **README.md**: Documentation for the frontend project.

### Backend

- **Src**
  - `app.js`: Entry point of the backend application, sets up the Express server.
  - **Controllers**
    - `reviewController.js`: Handles review-related operations.
  - **Models**
    - `reviewModel.js`: Defines the Review model schema for MongoDB.
  - **Routes**
    - `reviewRoutes.js`: Exports routes related to reviews.
  - **Config**
    - `db.js`: Handles database connection setup for MongoDB.

- **package.json**: Configuration file for npm, listing dependencies and scripts.
- **.env**: Contains environment variables for the backend application.
- **README.md**: Documentation for the backend project.

## Getting Started

### Prerequisites

- Node.js
- npm
- MongoDB (if using MongoDB as the database)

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

3. Navigate to the frontend directory and install dependencies:
   ```
   cd ../frontend
   npm install
   ```

### Running the Application

1. Start the backend server:
   ```
   cd backend
   node src/app.js
   ```

2. Start the frontend application:
   ```
   cd frontend
   npm start
   ```

### Usage

- Visit the frontend application in your browser to view and submit movie reviews.
- Use the backend API to manage reviews and movies.

## Contributing

Contributions are welcome! Please open an issue or submit a pull request for any improvements or features.

## License

This project is licensed under the ISC License.