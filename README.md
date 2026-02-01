# Kisan-Connect 🌾⚕️

A smart platform that translates technical farming and medical advice into rural India's local languages using Lingo.dev AI.

## 🚀 Features
- AI-powered translation to 6 Indian languages (Hindi, Bengali, Telugu, Marathi, Tamil, Gujarati)
- Multi-language website interface (English, Hindi, Bengali)
- Real-time translation API
- Responsive React frontend with Tailwind CSS
- Django backend for secure API handling

## 🐛 Known Issues (Help Needed!)
- **Translation not working**: API calls failing or returning errors
- **Bengali language support**: UI translations not loading properly
- **API integration**: Lingo.dev SDK integration needs debugging

## 🛠 Setup Instructions

### Prerequisites
- Python 3.8+
- Node.js 16+
- Git

### Backend Setup (Django)
```bash
# Clone the repository
git clone https://github.com/kavya-32/kisan-connect-lingo.git
cd kisan-connect-lingo

# Create virtual environment
python -m venv venv
venv\Scripts\activate  # Windows

# Install dependencies
pip install -r requirements.txt

# Set up environment variables
# Create .env file with your Lingo.dev API key
LINGODOTDEV_API_KEY=your_api_key_here

# Run migrations
python manage.py migrate

# Start backend server
python manage.py runserver
```

### Frontend Setup (React)
```bash
# In a new terminal, navigate to frontend folder
cd frontend

# Install dependencies
npm install

# Start development server
npm start
```

## 🌐 Access the Application
- Frontend: http://localhost:3000
- Backend API: http://localhost:8000/api/

## 🤝 How to Contribute
1. Fork the repository
2. Create a feature branch: `git checkout -b fix-translation-bug`
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 🎯 Focus Areas for Contributors
- Fix translation API integration
- Debug Bengali language loading
- Improve error handling
- Add more Indian languages
- Enhance UI/UX

## 📞 Contact
Join our Discord: [Lingo.dev Community](https://discord.gg/lingodotdev)

## The Problem
Language barriers prevent rural Indian farmers from accessing modern farming and medical knowledge, which is often available only in English or technical jargon.

## The Solution
Kisan-Connect uses Lingo.dev's AI localization engine to instantly translate and simplify technical content into 5-6 Indian languages, making expert knowledge accessible to everyone.

## Tech Stack
- **Backend**: Django with Django REST Framework
- **Frontend**: React.js with Tailwind CSS
- **Localization Engine**: Lingo.dev Python SDK
- **Deployment**: Vercel (frontend), Heroku/Railway (backend)

## Lingo.dev Features Used
- Real-time text translation
- Multi-language support for Indian languages
- AI-powered context awareness
- Python SDK integration for backend processing

## API Endpoints
- `POST /api/translate/`: Translate text to selected language

<<<<<<< HEAD
## License
MIT License
=======
## Contributing
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

>>>>>>> 3e019e54a38679adeedbce4725637912c42c3f82


## Social Media
Follow us on LinkedIn - https://www.linkedin.com/in/kavya-baghel/
