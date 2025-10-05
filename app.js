// Uni-GPT Voice Assistant
class UniGPTAssistant {
    constructor() {
        this.isListening = false;
        this.isSpeaking = false;
        this.conversationHistory = [];

        // Web Speech API
        this.recognition = null;
        this.synthesis = window.speechSynthesis;
        this.voices = [];

        // Configuration
        this.config = {
            apiKey: '',
            model: 'gpt-4o-mini',
            temperature: 0.7,
            systemPrompt: '',
            voice: null,
            speechRate: 1.0,
            autoListen: false
        };

        this.init();
    }

    init() {
        this.setupElements();
        this.loadConfiguration();
        this.setupSpeechRecognition();
        this.setupSpeechSynthesis();
        this.setupEventListeners();
        this.loadVoices();
    }

    setupElements() {
        this.voiceOrb = document.getElementById('voiceOrb');
        this.statusText = document.getElementById('statusText');
        this.voiceButton = document.getElementById('voiceButton');
        this.conversation = document.getElementById('conversation');
        this.settingsToggle = document.getElementById('settingsToggle');
        this.settingsContent = document.getElementById('settingsContent');
        this.apiKeyInput = document.getElementById('apiKey');
        this.modelSelect = document.getElementById('model');
        this.temperatureInput = document.getElementById('temperature');
        this.tempValue = document.getElementById('tempValue');
        this.systemPromptInput = document.getElementById('systemPrompt');
        this.voiceSelect = document.getElementById('voice');
        this.speechRateInput = document.getElementById('speechRate');
        this.rateValue = document.getElementById('rateValue');
        this.autoListenCheckbox = document.getElementById('autoListen');
        this.clearButton = document.getElementById('clearConversation');
    }

    loadConfiguration() {
        // Load from localStorage or use defaults
        const saved = localStorage.getItem('unigpt-config');
        if (saved) {
            this.config = { ...this.config, ...JSON.parse(saved) };
        }

        // Load from inputs
        this.config.apiKey = this.apiKeyInput.value || this.config.apiKey;
        this.config.model = this.modelSelect.value;
        this.config.temperature = parseFloat(this.temperatureInput.value);
        this.config.systemPrompt = this.systemPromptInput.value;
        this.config.speechRate = parseFloat(this.speechRateInput.value);

        // Update UI
        this.tempValue.textContent = this.config.temperature;
        this.rateValue.textContent = this.config.speechRate;
    }

    saveConfiguration() {
        localStorage.setItem('unigpt-config', JSON.stringify(this.config));
    }

    setupSpeechRecognition() {
        if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
            this.addMessage('system', 'Speech recognition is not supported in this browser. Please use Chrome or Edge.');
            return;
        }

        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        this.recognition = new SpeechRecognition();
        this.recognition.continuous = false;
        this.recognition.interimResults = false;
        this.recognition.lang = 'en-US';

        this.recognition.onstart = () => {
            this.isListening = true;
            this.updateUI('listening', 'Listening...');
        };

        this.recognition.onresult = (event) => {
            const transcript = event.results[0][0].transcript;
            this.handleUserInput(transcript);
        };

        this.recognition.onerror = (event) => {
            console.error('Speech recognition error:', event.error);
            this.updateUI('idle', 'Error: ' + event.error);
            this.isListening = false;
        };

        this.recognition.onend = () => {
            this.isListening = false;
            if (!this.isSpeaking && !this.config.autoListen) {
                this.updateUI('idle', 'Click to start');
            }
        };
    }

    setupSpeechSynthesis() {
        if ('speechSynthesis' in window) {
            // Load voices
            this.synthesis.onvoiceschanged = () => {
                this.loadVoices();
            };
        } else {
            this.addMessage('system', 'Speech synthesis is not supported in this browser.');
        }
    }

    loadVoices() {
        this.voices = this.synthesis.getVoices();
        this.voiceSelect.innerHTML = '';

        // Prefer English voices
        const englishVoices = this.voices.filter(v => v.lang.startsWith('en'));
        const otherVoices = this.voices.filter(v => !v.lang.startsWith('en'));

        [...englishVoices, ...otherVoices].forEach((voice, index) => {
            const option = document.createElement('option');
            option.value = index;
            option.textContent = `${voice.name} (${voice.lang})`;
            this.voiceSelect.appendChild(option);
        });

        // Select default voice (prefer Google US English or similar)
        const defaultVoice = this.voices.findIndex(v =>
            v.name.includes('Google') && v.lang === 'en-US'
        );
        if (defaultVoice !== -1) {
            this.voiceSelect.value = defaultVoice;
            this.config.voice = this.voices[defaultVoice];
        }
    }

    setupEventListeners() {
        // Voice button
        this.voiceButton.addEventListener('click', () => {
            this.toggleListening();
        });

        // Settings toggle
        this.settingsToggle.addEventListener('click', () => {
            this.settingsContent.classList.toggle('active');
        });

        // Configuration inputs
        this.apiKeyInput.addEventListener('change', (e) => {
            this.config.apiKey = e.target.value;
            this.saveConfiguration();
        });

        this.modelSelect.addEventListener('change', (e) => {
            this.config.model = e.target.value;
            this.saveConfiguration();
        });

        this.temperatureInput.addEventListener('input', (e) => {
            this.config.temperature = parseFloat(e.target.value);
            this.tempValue.textContent = this.config.temperature;
            this.saveConfiguration();
        });

        this.systemPromptInput.addEventListener('change', (e) => {
            this.config.systemPrompt = e.target.value;
            this.saveConfiguration();
        });

        this.voiceSelect.addEventListener('change', (e) => {
            this.config.voice = this.voices[e.target.value];
            this.saveConfiguration();
        });

        this.speechRateInput.addEventListener('input', (e) => {
            this.config.speechRate = parseFloat(e.target.value);
            this.rateValue.textContent = this.config.speechRate;
            this.saveConfiguration();
        });

        this.autoListenCheckbox.addEventListener('change', (e) => {
            this.config.autoListen = e.target.checked;
            this.saveConfiguration();
        });

        this.clearButton.addEventListener('click', () => {
            this.clearConversation();
        });

        // Close settings when clicking outside
        document.addEventListener('click', (e) => {
            if (!this.settingsContent.contains(e.target) &&
                !this.settingsToggle.contains(e.target)) {
                this.settingsContent.classList.remove('active');
            }
        });
    }

    toggleListening() {
        if (this.isListening) {
            this.stopListening();
        } else {
            this.startListening();
        }
    }

    startListening() {
        if (!this.recognition) {
            this.addMessage('system', 'Speech recognition not available');
            return;
        }

        if (this.isSpeaking) {
            this.stopSpeaking();
        }

        try {
            this.recognition.start();
            this.voiceButton.classList.add('active');
        } catch (error) {
            console.error('Error starting recognition:', error);
        }
    }

    stopListening() {
        if (this.recognition && this.isListening) {
            this.recognition.stop();
            this.voiceButton.classList.remove('active');
        }
    }

    async handleUserInput(text) {
        this.addMessage('user', text);
        this.updateUI('processing', 'Thinking...');

        try {
            const response = await this.getAIResponse(text);
            this.addMessage('assistant', response);
            this.speak(response);
        } catch (error) {
            console.error('Error getting AI response:', error);
            const errorMsg = 'Sorry, I encountered an error: ' + error.message;
            this.addMessage('system', errorMsg);
            this.speak(errorMsg);
            this.updateUI('idle', 'Click to start');
        }
    }

    async getAIResponse(userMessage) {
        if (!this.config.apiKey) {
            throw new Error('Please configure your OpenAI API key in settings');
        }

        // Build conversation context
        const messages = [
            {
                role: 'system',
                content: this.config.systemPrompt
            },
            ...this.conversationHistory.slice(-10), // Keep last 10 messages for context
            {
                role: 'user',
                content: userMessage
            }
        ];

        const response = await fetch('https://api.openai.com/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${this.config.apiKey}`
            },
            body: JSON.stringify({
                model: this.config.model,
                messages: messages,
                temperature: this.config.temperature,
                max_tokens: 500,
                presence_penalty: 0.6,
                frequency_penalty: 0.3
            })
        });

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.error?.message || 'API request failed');
        }

        const data = await response.json();
        const assistantMessage = data.choices[0].message.content;

        // Update conversation history
        this.conversationHistory.push(
            { role: 'user', content: userMessage },
            { role: 'assistant', content: assistantMessage }
        );

        return assistantMessage;
    }

    speak(text) {
        if (!this.synthesis) return;

        // Cancel any ongoing speech
        this.synthesis.cancel();

        const utterance = new SpeechSynthesisUtterance(text);

        if (this.config.voice) {
            utterance.voice = this.config.voice;
        }

        utterance.rate = this.config.speechRate;
        utterance.pitch = 1.0;
        utterance.volume = 1.0;

        utterance.onstart = () => {
            this.isSpeaking = true;
            this.updateUI('speaking', 'Speaking...');
        };

        utterance.onend = () => {
            this.isSpeaking = false;

            // Auto-listen for next command
            if (this.config.autoListen) {
                setTimeout(() => {
                    this.startListening();
                }, 500);
            } else {
                this.updateUI('idle', 'Click to start');
            }
        };

        utterance.onerror = (event) => {
            console.error('Speech synthesis error:', event);
            this.isSpeaking = false;
            this.updateUI('idle', 'Click to start');
        };

        this.synthesis.speak(utterance);
    }

    stopSpeaking() {
        if (this.synthesis) {
            this.synthesis.cancel();
            this.isSpeaking = false;
        }
    }

    addMessage(type, text) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${type}-message`;
        messageDiv.textContent = text;
        this.conversation.appendChild(messageDiv);
        this.conversation.scrollTop = this.conversation.scrollHeight;
    }

    updateUI(state, statusText) {
        this.statusText.textContent = statusText;
        this.voiceOrb.className = 'voice-orb ' + state;
    }

    clearConversation() {
        this.conversationHistory = [];
        this.conversation.innerHTML = '<div class="message system-message">Conversation cleared. Ready for a fresh start!</div>';
    }
}

// Initialize the assistant when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.assistant = new UniGPTAssistant();
});
