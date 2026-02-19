# Movie App Setup Instructions

## Overview
This project is a Netflix-style movie application built with React and TypeScript. Since PHP is not available in your environment, we have implemented the TMDB API integration directly in the frontend using Axios.

## Features
- **Netflix Landing Page**: Authentic UI with Banner, Rows, and Navbar.
- **Real-time Data**: Fetches movies from TMDB API (requires API Key).
- **Mock Data Fallback**: Works offline or without an API Key using mock data.
- **Guest Access**: Bypass login for quick demo.

## Setup Steps

### 1. Install Dependencies
Run the following command to install required packages:
```bash
npm install
```

### 2. Configure TMDB API Key (For Real-time Data)
To see real movies instead of mock data:
1.  Go to [The Movie Database (TMDB)](https://www.themoviedb.org/documentation/api) and sign up/login.
2.  Go to your account settings -> API -> Request an API Key.
3.  Copy your **API Key (v3 auth)**.
4.  Open the `.env` file in the root directory.
5.  Replace `YOUR_TMDB_API_KEY_HERE` with your actual key:
    ```env
    VITE_TMDB_API_KEY=your_actual_api_key_12345
    ```
6.  Restart the development server if it's running.

### 3. Run the Application
Start the local development server:
```bash
npm run dev
```

### 4. Access the App
1.  Open your browser to `http://localhost:5173`.
2.  On the Login page, click **Guest Access (Demo Mode)** (at the bottom) to skip login.
3.  Enjoy the Netflix-style interface!

## Technical Details
- **Frontend**: React, TypeScript, Vite
- **Styling**: Custom CSS (`src/MovieApp.css`) mimicking Netflix
- **API Client**: `axios` configured in `src/api/tmdbAxios.ts`
- **Requests**: defined in `src/api/tmdbRequests.ts`
