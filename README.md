# Matrix Terminal Chatbot Interface

A Matrix-themed terminal interface for chatbot interactions with n8n webhook integration.

## Features

- 🎨 Matrix-style blue terminal theme with falling text animation
- 💬 Real-time chat interface
- 🔗 n8n webhook integration
- 📱 Fully responsive design
- ⚡ Fast and lightweight

## Local Development

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Open http://localhost:8080 in your browser

## Environment Variables

This project uses environment variables to keep sensitive information secure.

### Required Variables

- `N8N_WEBHOOK_URL` - Your n8n webhook endpoint URL

### Local Development

Create a `.env` file (not committed to git):
```
N8N_WEBHOOK_URL=https://your-n8n-instance.com/webhook/your-id
```

### Vercel Deployment

Set the environment variable in Vercel dashboard or CLI:
```bash
vercel env add N8N_WEBHOOK_URL
```

## Deployment

### Deploy to Vercel

1. Push code to GitHub
2. Import repository in Vercel dashboard
3. Add environment variable `N8N_WEBHOOK_URL`
4. Deploy

Or use Vercel CLI:
```bash
vercel --prod
```

## Project Structure

```
public/
├── index.html          # Main HTML file
├── styles.css          # Matrix terminal styling
├── config.js           # Configuration loader
├── matrix-rain.js      # Falling text animation
└── app.js              # Chat functionality

vercel.json             # Vercel deployment config
.env.example            # Environment variable template
```

## Security

- ✅ No API keys or webhooks committed to repository
- ✅ Environment variables used for sensitive data
- ✅ `.gitignore` configured properly

## License

ISC
