# Permit to Work (PTW) System

A comprehensive web-based Permit to Work System with AI-powered Job Safety Analysis, built with Node.js and integrated with Google Gemini AI.

## Features

✅ **Multi-Role System**
- Work Requester: Create PTW requests
- CCR Manager: Review and approve permits
- HSE Officer: Verify and grant clearance

✅ **AI-Powered JSA**
- Automatic Job Safety Analysis generation using Gemini AI
- Hazard identification and control recommendations

✅ **Workflow Management**
- 6-step approval process
- Digital sign-offs
- Audit trail

✅ **Data Management**
- CSV export
- QR code integration ready
- Complete permit history

## Prerequisites

- Node.js (v16+)
- Google Gemini API Key (free at https://ai.google.dev)

## Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Create `.env.local` and add your Gemini API key:
   ```
   GEMINI_API_KEY=your-api-key-here
   PORT=3000
   ```

## Running Locally

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

## Demo Credentials

- **Requester**: username: `requester1`, PIN: `1234`
- **CCR Manager**: username: `ccr1`, PIN: `5678`
- **HSE Officer**: username: `hse1`, PIN: `9012`

## Deployment

### Railway (Recommended)
1. Push code to GitHub
2. Go to railway.app
3. Create new project from GitHub repo
4. Add environment variable: `GEMINI_API_KEY`
5. Deploy!

### Vercel
1. Push code to GitHub
2. Import project on vercel.com
3. Add environment variables
4. Deploy!

## API Endpoints

- `POST /api/login` - User authentication
- `POST /api/permits` - Create new permit
- `GET /api/permits` - List all permits
- `GET /api/permits/:id` - Get permit details
- `POST /api/permits/:id/jsa` - Generate JSA
- `POST /api/permits/:id/ccr-approve` - CCR approval
- `POST /api/permits/:id/hse-approve` - HSE sign-off
- `GET /api/permits/export/csv` - Export permits

## Tech Stack

- Frontend: HTML5, CSS3, Vanilla JavaScript
- Backend: Node.js, Express.js
- AI: Google Gemini API
- Database: In-memory (upgrade to MongoDB for production)

## Future Enhancements

- MongoDB integration
- Real digital signatures
- QR code field verification
- Mobile app
- Email notifications
- Advanced reporting

## License

NASD & Orient - 2026
