# Backend API

Express.js API server for the portfolio website.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file (copy from `.env.example`):
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/portfolio
JWT_SECRET=your-secret-key-change-in-production
NODE_ENV=development
```

3. Seed the database:
```bash
npm run seed
```

4. Start the server:
```bash
npm run dev
```

## Scripts

- `npm start` - Start production server
- `npm run dev` - Start development server with watch mode
- `npm run seed` - Seed database with initial data

## API Documentation

See main README.md for API endpoint documentation.

