# Uni-GPT Voice Assistant (MVP Demo)

🎙️ Professional voice-powered AI assistant for UniQube bathroom pods and kitchens. Built with OpenAI GPT-4o-mini and Web Speech API.

## ✨ Features

- **🎤 Voice-First Interface** - Hands-free interaction using Web Speech API
- **🧠 GPT-4o-mini Powered** - Advanced conversational AI
- **💬 Context-Aware** - Maintains conversation history
- **🎨 Beautiful UI** - Professional design with voice visualization
- **⚙️ Fully Configurable** - Adjust model, temperature, prompts, voice settings
- **🔄 Continuous Mode** - Optional auto-listen for seamless conversations
- **📱 Responsive** - Works on desktop and mobile devices

## 🚀 Quick Start

### Deploy to Vercel (Recommended)

1. **Click to Deploy:**
   [![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/uni-gpt)

2. **Or use Vercel CLI:**
   ```bash
   npm i -g vercel
   vercel
   ```

### Local Development

Simply open `index.html` in a modern browser (Chrome or Edge recommended for best compatibility).

Or serve locally:
```bash
# Python
python -m http.server 8080

# Node.js
npx serve
```

Then visit `http://localhost:8080`

## 🎯 Usage

1. **Click the microphone button** or the animated orb
2. **Speak your question** (e.g., "What's the weather today?")
3. **Listen to the response** - The assistant will speak back
4. **Optional:** Enable "Continuous Conversation Mode" in settings for hands-free back-and-forth

### Example Queries

- "What's my schedule for today?"
- "Give me the weather forecast"
- "Add milk to my grocery list"
- "What can I cook with chicken and tomatoes?"
- "Set the lights to 40%"

## ⚙️ Configuration

Click the **⚙️ Settings** button to configure:

- **API Key**: Your OpenAI API key
- **Model**: Choose between GPT-4o-mini, GPT-4o, or GPT-4 Turbo
- **Temperature**: Control response creativity (0.0 - 1.0)
- **System Prompt**: Customize the assistant's behavior and personality
- **Voice**: Select from available system voices
- **Speech Rate**: Adjust speaking speed (0.5 - 2.0x)
- **Auto-Listen**: Enable continuous conversation mode

All settings are saved to browser localStorage.

## 📁 Project Structure

```
UNI-Gpt/
├── index.html       # Main application
├── styles.css       # Professional styling & animations
├── app.js           # Voice recognition, OpenAI integration, speech synthesis
├── vercel.json      # Vercel deployment config
├── .gitignore       # Git ignore rules
└── README.md        # This file
```

## 🔧 Technical Details

### Technologies Used

- **Web Speech API** - Browser-native speech recognition and synthesis
- **OpenAI API** - GPT-4o-mini for intelligent responses
- **Vanilla JavaScript** - No frameworks, lightweight and fast
- **CSS3 Animations** - Smooth voice visualizations

### Browser Compatibility

- ✅ Google Chrome (Recommended)
- ✅ Microsoft Edge
- ⚠️ Safari (Limited speech recognition support)
- ⚠️ Firefox (No speech recognition support)

### Privacy & Security

- **No backend required** - All processing happens client-side
- **API key stored locally** - Saved in browser localStorage only
- **No conversation logging** - History cleared on refresh (unless saved locally)
- **Secure HTTPS** - Required for microphone access

## 🗺️ Roadmap

This demo will evolve into the full Uni-GPT system with:

### Phase 2 - Skills Integration
- ✅ Calendar management (Google Calendar)
- ✅ Email summaries (Gmail)
- ✅ Weather forecasts (OpenWeather API)
- ✅ News briefings (RSS feeds)
- ✅ Recipe suggestions & cooking timers
- ✅ Grocery list management
- ✅ Smart home controls (Matter/MQTT)

### Phase 3 - Device Deployment
- Wake word detection ("Uni")
- Offline ASR with Whisper
- Low-latency TTS with Piper
- Debian-based device firmware
- 80-85dB noise resistance
- Hardware mute switch

## 🤝 Contributing

This is a client demo project. For production deployment questions, contact the UniQube team.

## 📄 License

Proprietary - UniQube Technologies

---

**Built for UniQube** | Powered by OpenAI GPT-4o-mini
