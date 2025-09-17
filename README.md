# RAG Chatbot Frontend

A modern, responsive React frontend for the News RAG Chatbot that provides an intuitive chat interface for interacting with real-time news information.

## ✨ Features

- **Real-time Chat Interface**: Smooth, responsive chat experience with typing indicators
- **Streaming Responses**: Real-time message streaming for better user experience
- **Session Management**: Persistent chat sessions with local storage
- **Modern UI/UX**: Clean, professional design built with Tailwind CSS
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Auto-scroll**: Automatic scrolling to latest messages
- **Message History**: Full conversation history with timestamps
- **Clear Chat**: Easy session reset functionality

## 🛠️ Tech Stack

- **React 18** - Modern React with hooks
- **TypeScript** - Type-safe development
- **Vite** - Fast build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Beautiful, customizable icons
- **ESLint** - Code linting and formatting

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Running RAG Chatbot Backend (see backend README)

### Installation

1. **Navigate to the frontend directory:**

   ```bash
   cd rag-chatbot-frontend
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Configure API endpoint (optional):**

   Create a `.env` file in the root directory if you need to customize the backend URL:

   ```env
   VITE_API_BASE_URL=http://localhost:5000
   ```

   By default, it connects to `http://localhost:5000`.

4. **Start the development server:**

   ```bash
   npm run dev
   ```

5. **Open your browser:**
   Navigate to `http://localhost:5173` (or the port shown in your terminal)

### Production Build

```bash
# Build for production
npm run build

# Preview production build locally
npm run preview
```

## 🏗️ Project Structure

```
src/
├── components/
│   ├── ChatHeader.tsx       # Header with session info and controls
│   ├── ChatInput.tsx        # Message input component
│   ├── ChatMessage.tsx      # Individual message display
│   └── TypingIndicator.tsx  # Loading/typing animation
├── hooks/
│   └── useChat.ts          # Chat state management and API calls
├── types/
│   └── chat.ts             # TypeScript type definitions
├── App.tsx                 # Main application component
├── main.tsx               # Application entry point
├── index.css              # Global styles and Tailwind imports
└── vite-env.d.ts          # Vite environment types
```

## 🎨 UI Components

### ChatHeader

- Displays current session ID
- Clear chat functionality
- Responsive design with mobile-friendly layout

### ChatMessage

- Supports both user and bot messages
- Timestamp display
- Markdown-like formatting for bot responses
- Smooth animations

### ChatInput

- Multi-line text input with auto-resize
- Send button with loading states
- Keyboard shortcuts (Enter to send, Shift+Enter for new line)
- Character limit handling

### TypingIndicator

- Real-time streaming response display
- Animated typing dots during loading
- Smooth text appearance

## 🔧 Configuration

### Environment Variables

| Variable            | Description          | Default                 |
| ------------------- | -------------------- | ----------------------- |
| `VITE_API_BASE_URL` | Backend API base URL | `http://localhost:5000` |

### Customization

#### Styling

The app uses Tailwind CSS for styling. You can customize the design by:

1. **Colors**: Modify the color scheme in `tailwind.config.js`
2. **Components**: Update component styles in individual `.tsx` files
3. **Global Styles**: Edit `src/index.css` for global customizations

#### API Integration

The `useChat` hook manages all API interactions. Key features:

- Automatic session management
- Local storage persistence
- Error handling
- Streaming response support
- Connection retry logic

## 🎯 How It Works

### Chat Flow

1. **User Input**: User types a message and clicks send
2. **API Call**: Message sent to backend `/chat/conversation` endpoint
3. **Streaming**: Response streamed back in real-time
4. **Display**: Messages displayed with smooth animations
5. **Persistence**: Session saved to localStorage

### Session Management

- Sessions are automatically created and managed
- Chat history persists across browser sessions
- Users can clear chat to start fresh
- Session IDs are displayed for reference

### Error Handling

- Network errors are gracefully handled
- Loading states provide user feedback
- Retry mechanisms for failed requests
- User-friendly error messages

## 📱 Responsive Design

The interface adapts to different screen sizes:

- **Desktop**: Full-width layout with sidebar potential
- **Tablet**: Optimized spacing and touch targets
- **Mobile**: Stack layout with mobile-first design
- **Accessibility**: Keyboard navigation and screen reader support

## 🔍 Usage Examples

### Basic Chat

1. Open the application
2. Type your news-related question
3. Press Enter or click Send
4. Watch the AI response stream in real-time

### Example Queries

- "What's the latest news about artificial intelligence?"
- "Tell me about recent developments in renewable energy"
- "What happened in the stock market today?"
- "Any breaking news from New York?"

### Session Management

- Your conversation history is automatically saved
- Refresh the page to see your previous messages
- Click "Clear Chat" to start a new session
- Session ID is shown in the header for reference

## 🚨 Troubleshooting

### Common Issues

1. **Backend Connection Failed**

   - Ensure the backend server is running on the correct port
   - Check `VITE_API_BASE_URL` in your `.env` file
   - Verify CORS is properly configured on the backend

2. **Messages Not Sending**

   - Check browser console for error messages
   - Verify network connectivity
   - Ensure backend API endpoints are accessible

3. **Styling Issues**

   - Clear browser cache and reload
   - Check if Tailwind CSS is properly loaded
   - Verify all dependencies are installed

4. **Performance Issues**
   - Check for memory leaks in browser dev tools
   - Consider clearing localStorage if it's full
   - Monitor network requests for bottlenecks

### Development Tips

- Use browser dev tools to monitor API calls
- Check the Network tab for request/response details
- Use React Developer Tools for component debugging
- Monitor console for any error messages

## 🛠️ Development Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linting
npm run lint
```
