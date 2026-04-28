# Zero Two — Personal AI Agent

## Prerequisites

- Node.js 18+
- Python 3.8+
- MongoDB 6+
- Windows/macOS/Linux

## Installation

### 1. Install Node.js Dependencies

```bash
npm install
```

### 2. Install Python Dependencies

```bash
cd python
pip install -r requirements.txt
cd ..
```

### 3. Download Vosk Model

Download from: https://alphacephei.com/vosk/models

Place in: `python/models/vosk-model-small-en-us-0.15`

### 4. Configure Environment

```bash
cp .env.example .env
```

Edit `.env` with your configuration.

### 5. Start MongoDB

Ensure MongoDB is running on `mongodb://localhost:27017`

## Running

### Development Mode

```bash
npm run dev
```

### Production Build

```bash
npm run build
```

### Start Python Server Manually

```bash
npm run python-server
```

## Project Structure

```
zero-two/
├── main.js                 # Electron main process
├── preload.js              # Secure preload scripts
├── renderer/               # UI files
│   ├── index.html
│   ├── renderer.js
│   └── styles.css
├── node/                   # Node.js modules
│   ├── controller.js
│   ├── auth-manager.js
│   ├── tool-registry.js
│   ├── python-bridge.js
│   └── ...
├── python/                 # Python AI modules
│   ├── server.py
│   ├── voice_processor.py
│   └── face_auth.py
└── config/                 # Configuration files
```

## Features

- Wake word activation ("Hey Zero Two", "Hello Zero Two")
- Multi-factor authentication (Face + Voice)
- System command execution
- File operations
- Automation workflows
- Voice interaction (STT/TTS)
- Action logging
- Security validation

## Security

- Commands validated against blocked list
- Confirmation required for system actions
- Authentication required for privileged operations
- All actions logged
- Sensitive data encrypted

## License

MIT
