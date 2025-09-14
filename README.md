# SaaS Contracts Dashboard

A modern React + Tailwind CSS single-page application for managing SaaS contracts. This dashboard allows users to login, upload files, view contracts with filters and search, and explore contract insights.

## Features

- **Login**: Mock authentication (password: test123)
- **Dashboard**: Contracts table with search, filters, and pagination
- **Contract Details**: View clauses, AI insights, and evidence
- **Upload Modal**: Simulate file uploads
- **Responsive Design**: Works on desktop and mobile

## Tech Stack

- React (functional components, hooks)
- Tailwind CSS
- React Router
- Context API for state management
- Vite for build tool

## Setup Instructions

1. Clone the repository:
   ```
   git clone <repo-url>
   cd ui-ux
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Start the development server:
   ```
   npm run dev
   ```

4. Open your browser to `http://localhost:5173`

## Deployment

The app is deployed on Vercel: [Live Demo](https://your-vercel-link.com)

## Project Structure

```
src/
├── components/
│   ├── Sidebar.jsx
│   ├── Topbar.jsx
│   ├── Filters.jsx
│   ├── ContractTable.jsx
│   └── UploadModal.jsx
├── pages/
│   ├── Login.jsx
│   ├── Dashboard.jsx
│   └── ContractDetail.jsx
├── context/
│   ├── AuthContext.jsx
│   └── ContractsContext.jsx
├── data/
│   └── contracts.json
├── App.jsx
└── main.jsx
```

## Decisions Made

- Used Context API for state management as specified.
- Mock data stored in JSON file for simplicity.
- Responsive design using Tailwind's responsive utilities.
- Functional components with hooks throughout.

## Assumptions

- Mock API data is sufficient for demonstration.
- No backend integration required.
- Browser localStorage for auth persistence.

## UI/UX Expectations

- Clean, modern design.
- Responsive (desktop & mobile).
