# Kisan-Connect

## Introduction
Kisan-Connect is a smart platform that translates technical farming and medical advice into local Indian languages using AI-powered localization. It simplifies complex terms to make information accessible to rural farmers.

## The Problem
Language barriers prevent rural Indian farmers from accessing modern farming and medical knowledge, which is often available only in English or technical jargon.

## The Solution
Kisan-Connect uses Lingo.dev's AI localization engine to instantly translate and simplify technical content into 5-6 Indian languages, making expert knowledge accessible to everyone.

## Features
- **Smart Translator**: Translate English text to Hindi, Bengali, Telugu, Marathi, Tamil, and Gujarati
- **Difficulty Toggler**: Simplify technical terms into easy-to-understand language
- **AI-Powered**: Uses Lingo.dev for high-quality, context-aware translations

## Tech Stack
- **Backend**: Django with Django REST Framework
- **Frontend**: React.js with Tailwind CSS
- **Localization Engine**: Lingo.dev Python SDK
- **Deployment**: Vercel (frontend), Heroku/Railway (backend)

## How to Run

### Backend Setup
1. Navigate to the project root
2. Create virtual environment: `python -m venv .venv`
3. Activate: `.venv\Scripts\activate` (Windows)
4. Install dependencies: `pip install -r requirements.txt`
5. Set up environment: Copy `.env.example` to `.env` and add your Lingo.dev API key
6. Run migrations: `python manage.py migrate`
7. Start server: `python manage.py runserver`

### Frontend Setup
1. Navigate to `frontend/` folder
2. Install dependencies: `npm install`
3. Start development server: `npm start`

## Lingo.dev Features Used
- Real-time text translation
- Multi-language support for Indian languages
- AI-powered context awareness
- Python SDK integration for backend processing

## API Endpoints
- `POST /api/translate/`: Translate text to selected language

## Contributing
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License
MIT License

## Demo
[Link to demo video/screen recording]

## Social Media
Follow us on LinkedIn/Twitter for updates!