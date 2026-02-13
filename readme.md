# Furniture Search Project

## Project Setup

### Required Environment Variables

Before running the application, you must set the following environment variables in your `.env` file located in the root directory:

- `PORT`: The port number on which the backend server will listen (e.g., 3000).
- `MONGODB_URI`: The connection string for your MongoDB database.
- `GOOGLE_API_KEY`: Your Google Cloud API Key.

> **IMPORTANT:** The Google Cloud Project associated with your `GOOGLE_API_KEY` **must have billing enabled** and **cannot be on the free tier**. This is necessary to access required Google Cloud services without usage limitations that would break the application.

### Running the Application

To run the project, you need to start both the backend server and the frontend development server.

#### Backend
1. Open a terminal in the root directory of the project.
2. Install the dependencies:
   ```bash
   npm install
   ```
3. Start the backend server:
   ```bash
   npm run dev
   ```
   > **Note:** The server will only start listening for requests **after** the embeddings are generated. Please wait for this process to complete.

#### Frontend
1. Open a new terminal window or tab.
2. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
3. Install the dependencies:
   ```bash
   npm install
   ```
4. Start the frontend development server:
   ```bash
   npm run dev
   ```
