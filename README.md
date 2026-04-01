# URL Shortener

A full-stack URL shortening service built with React (Vite) frontend and Node.js/Express backend.

## Features

- 🔗 Shorten long URLs to compact links
- 📊 Track click statistics (total clicks, creation date, last accessed)
- 📱 Responsive design with Vite's clean aesthetic  
- ⚡ Fast performance with modern tech stack
- 🛡️ Rate limiting protection
- 📈 Real-time analytics

## Tech Stack

### Frontend
- **React 19.2.4** with Vite 8.0.1
- **TypeScript** for type safety
- **CSS3** with modern features (CSS custom properties, flexbox, grid)
- **Responsive design** with mobile-first approach

### Backend  
- **Node.js** with Express 5.2.1
- **MongoDB** with Mongoose for data persistence
- **Rate limiting** with express-rate-limit
- **Environment-based configuration**

## Project Structure

```
url-shortener/
├── frontend/          # React + Vite frontend
│   ├── src/
│   │   ├── api/       # API service functions  
│   │   ├── assets/    # Static assets
│   │   └── components/
├── backend/           # Node.js + Express backend
│   ├── controllers/   # Business logic
│   ├── middlewares/   # Custom middleware
│   ├── models/        # MongoDB schemas
│   ├── routes/        # API endpoints
│   └── server.js      # Entry point
└── README.md
```

## Setup Instructions

### Prerequisites
- Node.js 18+ 
- MongoDB (local or Atlas)
- Git

### Backend Setup
```bash
cd backend
npm install
cp .env.example .env  # Configure your MongoDB URL and port
npm run dev
```

### Frontend Setup
```bash
cd frontend  
npm install
npm run dev
```

### Environment Variables
Create a `.env` file in the backend directory:
```
PORT=3000
MONGODB_URL=mongodb://localhost:27017/url-shortener
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/shorten` | Create a short URL |
| GET | `/:shortCode` | Redirect to original URL |
| GET | `/stats/:shortCode` | Get URL statistics |
| GET | `/urls` | Get all URLs |

## Usage

1. **Shorten a URL**: Enter any long URL in the input field and click "Shorten URL"
2. **Access short URL**: Click on the generated short link to redirect to the original
3. **View statistics**: Use the stats endpoint to see click analytics
4. **Copy to clipboard**: Use the copy button to share your short URL

## Rate Limiting

- **10 URLs per 15 minutes** per IP address
- Prevents spam and abuse
- Configurable in `middlewares/rateLimiting.js`

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes  
4. Test thoroughly
5. Submit a pull request

## License

MIT License - feel free to use this project for learning and development.

## Things to notice

I did use Copilot AI to mostly generate the UIs, but since it's not too smart with it, I would just cancel and redo them on my own. it is also responsible for the generation of ```README.md```. But everytime it generates something (for example: ```README.md```), I would be checking every lines to see if it's messing something up or not.

P/S: This project was my application to a company's position of Web Dev Internship while enrolling in AWS Accelerator Program Internship, but afterwards, I decided to not submit the project due to self-beliefs lol.
