# 🤖 AI Self-Introduction Assistant

An intelligent chatbot built with **SvelteKit**, **Svelte 5**, **LangChain**, and **Google Gemini AI** that helps users craft compelling self-introductions for various contexts - job interviews, networking events, presentations, and more.

## ✨ Features

- 🧠 **Powered by Google Gemini Pro**: Advanced AI model via LangChain for intelligent responses
- 💬 **Interactive Chat Interface**: Real-time conversation with message history
- 🎯 **Context-Aware**: Tailored self-introductions for different scenarios
- 🎨 **Modern UI**: Clean, responsive design built with Tailwind CSS
- ⚡ **SvelteKit + Svelte 5**: Leverages the latest Svelte runes syntax for optimal performance
- 📱 **Mobile-Friendly**: Responsive design that works across all devices
- 🔄 **Real-time Feedback**: Loading states, typing indicators, and smooth animations
- 🧹 **Easy Reset**: Clear chat functionality to start fresh conversations

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm
- Google AI API key (free tier available)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://gitlab.com/sarkarpriyam07/ai-self-introduction-assistant.git
   cd ai-self-introduction-assistant
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` and add your Google AI API key:
   ```env
   GEMINI_API_KEY=your_gemini_api_key_here
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser** and visit `http://localhost:5173`

### Getting Your API Key

1. Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with your Google account
3. Click "Create API Key"
4. Copy the generated key to your `.env` file

## 💡 How to Use

1. **Start a Conversation**: Type your message in the chat input
2. **Provide Context**: Tell the bot about:
   - The occasion (job interview, networking, presentation)
   - Your background, skills, and experience
   - Target audience or industry
   - Specific goals or tone you want

3. **Get Personalized Help**: The AI will help you craft:
   - Professional self-introductions
   - Networking pitches
   - Interview responses
   - Elevator pitches
   - Social media bios

### Example Prompts

```
"Help me create a self-introduction for a software engineering job interview"

"I need a 30-second elevator pitch for a marketing networking event"

"Create a professional bio for my LinkedIn profile - I'm a UX designer"

"Help me introduce myself at a startup pitch competition"
```

## 🛠️ Technology Stack

- **[SvelteKit](https://kit.svelte.dev/)** - Full-stack web framework
- **[Svelte 5](https://svelte.dev/)** - Modern reactive framework with runes
- **[LangChain](https://langchain.com/)** - AI application framework
- **[Google Gemini](https://ai.google.dev/)** - Advanced AI language model
- **[Tailwind CSS](https://tailwindcss.com/)** - Utility-first CSS framework
- **[TypeScript](https://www.typescriptlang.org/)** - Type-safe JavaScript

## 📁 Project Structure

```
├── src/
│   ├── routes/
│   │   ├── api/chat/+server.ts    # Chat API endpoint
│   │   └── +page.svelte           # Main chat interface
│   ├── app.html                   # HTML template
│   └── lib/                       # Shared utilities
├── static/                        # Static assets
├── .env.example                   # Environment variables template
└── README.md
```

## 🔧 Configuration

### Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `GEMINI_API_KEY` | Your Google AI API key | ✅ Yes |

### Model Configuration

You can customize the AI model settings in `src/routes/api/chat/+server.ts`:

```typescript
const model = new ChatGoogleGenerativeAI({
  model: 'gemini-pro',           // Model version
  maxOutputTokens: 2048,         // Response length limit
  temperature: 0.7,              // Creativity level (0-1)
  apiKey: GEMINI_API_KEY,
});
```

## 🚀 Deployment

### GitLab Pages

1. Create `.gitlab-ci.yml` in your project root:
   ```yaml
   image: node:18
   
   variables:
     GEMINI_API_KEY: $GEMINI_API_KEY
   
   pages:
     stage: deploy
     script:
       - npm install
       - npm run build
       - mv build public
     artifacts:
       paths:
         - public
     only:
       - main
   ```

2. Add `GEMINI_API_KEY` to your GitLab CI/CD variables:
   - Go to **Settings > CI/CD > Variables**
   - Add `GEMINI_API_KEY` with your API key value
   - Mark as **Protected** and **Masked**

3. Push to main branch to trigger deployment

### Other Platforms

- **Vercel**: Connect GitLab repository and add environment variables
- **Netlify**: Link GitLab repo, configure build command as `npm run build`
- **Railway**: Import from GitLab and add environment variables
- **Self-hosted**: Build with `npm run build` and serve the `build` directory

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

1. **Fork the project** on GitLab
2. **Create a feature branch**: `git checkout -b feature/amazing-feature`
3. **Make your changes** and add tests if applicable
4. **Commit your changes**: `git commit -m 'Add amazing feature'`
5. **Push to the branch**: `git push origin feature/amazing-feature`
6. **Open a Merge Request**

### Development Guidelines

- Follow TypeScript best practices
- Use Svelte 5 runes syntax (`$state`, `$derived`, etc.)
- Maintain responsive design principles
- Add error handling for API calls
- Write clear commit messages

## 🐛 Troubleshooting

### Common Issues

**API Key Errors**
```
Error: Failed to generate response - API key not configured
```
- Ensure your `GEMINI_API_KEY` is set in `.env`
- Verify the API key is valid and active

**Build Errors**
```
Module not found: @langchain/core/messages
```
- Run `npm install` to ensure all dependencies are installed
- Check that Node.js version is 18+

**Development Server Issues**
- Clear cache: `rm -rf .svelte-kit node_modules package-lock.json`
- Reinstall: `npm install`
- Restart dev server: `npm run dev`

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Google AI](https://ai.google.dev/) for the Gemini API
- [LangChain](https://langchain.com/) for the AI framework
- [Svelte Team](https://svelte.dev/) for the amazing framework
- [Tailwind CSS](https://tailwindcss.com/) for the styling system

## 📞 Support

Having issues? Here's how to get help:

- 🐛 **Bug Reports**: [Open an issue](https://gitlab.com/yourusername/ai-self-introduction-assistant/-/issues)
- 💡 **Feature Requests**: [Create a feature request](https://gitlab.com/yourusername/ai-self-introduction-assistant/-/issues)
- 💬 **Questions**: Start a discussion in the project

---

<div align="center">

**Made with ❤️ using SvelteKit and Google Gemini AI**

[Demo](https://your-demo-link.gitlab.io) • [Report Bug](https://gitlab.com/yourusername/ai-self-introduction-assistant/-/issues) • [Request Feature](https://gitlab.com/yourusername/ai-self-introduction-assistant/-/issues)

</div>