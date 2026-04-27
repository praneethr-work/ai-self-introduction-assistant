<script lang="ts">
  interface Message {
    role: 'user' | 'assistant';
    content: string;
    timestamp: Date;
  }

  let messages: Message[] = $state([]);
  let currentMessage = $state('');
  let isLoading = $state(false);
  let chatContainer: HTMLDivElement;

  async function sendMessage() {
    if (!currentMessage.trim() || isLoading) return;

    const userMessage: Message = {
      role: 'user',
      content: currentMessage.trim(),
      timestamp: new Date()
    };

    messages.push(userMessage);
    const messageToSend = currentMessage;
    currentMessage = '';
    isLoading = true;

    setTimeout(() => scrollToBottom(), 50);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: messageToSend,
          history: messages.slice(0, -1)
        }),
      });

      const data = await response.json();

      if (data.success) {
        const assistantMessage: Message = {
          role: 'assistant',
          content: data.response,
          timestamp: new Date()
        };
        messages.push(assistantMessage);
      } else {
        const errorMessage: Message = {
          role: 'assistant',
          content: `Error: ${data.error}${data.details ? ` - ${data.details}` : ''}`,
          timestamp: new Date()
        };
        messages.push(errorMessage);
      }
    } catch (error) {
      const errorMessage: Message = {
        role: 'assistant',
        content: 'Sorry, I encountered an error while processing your request.',
        timestamp: new Date()
      };
      messages.push(errorMessage);
      console.error('Error sending message:', error);
    } finally {
      isLoading = false;
      setTimeout(() => scrollToBottom(), 50);
    }
  }

  function scrollToBottom() {
    if (chatContainer) {
      chatContainer.scrollTop = chatContainer.scrollHeight;
    }
  }

  function handleKeydown(event: KeyboardEvent) {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      sendMessage();
    }
  }

  function clearChat() {
	// Clearing the array of messages already present
    messages = [];
  }

  function formatTime(date: Date): string {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }
</script>

<main class="min-h-screen bg-gray-50 p-4">
  <div class="max-w-4xl mx-auto bg-white rounded-lg shadow-lg overflow-hidden">
    <header class="bg-blue-600 text-white p-4">
      <div class="flex justify-between items-center">
        <h1 class="text-xl font-bold">Student AI chatbot</h1>
        <button
          onclick={clearChat}
          class="px-3 py-1 bg-blue-700 hover:bg-blue-800 rounded text-sm transition-colors"
        >
          Clear Chat
        </button>
      </div>
    </header>

    <div 
      bind:this={chatContainer}
      class="h-96 overflow-y-auto p-4 space-y-4"
    >
      {#if messages.length === 0}
        <div class="text-center text-gray-500 py-8">
          <p class="text-lg">Welcome! to BMSCE 4B IAI class.</p>
          <p class="text-sm mt-2">Ask me anything about IAI</p>
        </div>
      {/if}

      {#each messages as message}
        <div class="flex {message.role === 'user' ? 'justify-end' : 'justify-start'}">
          <div class="max-w-xs lg:max-w-md px-4 py-2 rounded-lg {
            message.role === 'user' 
              ? 'bg-blue-600 text-white ml-auto' 
              : 'bg-gray-200 text-gray-800'
          }">
            <p class="whitespace-pre-wrap">{@html message.content}</p>
            <p class="text-xs opacity-70 mt-1">
              {formatTime(message.timestamp)}
            </p>
          </div>
        </div>
      {/each}

      {#if isLoading}
        <div class="flex justify-start">
          <div class="bg-gray-200 text-gray-800 px-4 py-2 rounded-lg">
            <div class="flex items-center space-x-2">
              <div class="flex space-x-1">
                <div class="w-2 h-2 bg-gray-500 rounded-full animate-bounce"></div>
                <div class="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style="animation-delay: 0.1s;"></div>
                <div class="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style="animation-delay: 0.2s;"></div>
              </div>
              <span class="text-sm">Replying...</span>
            </div>
          </div>
        </div>
      {/if}
    </div>

    <!-- Input message textarea-->
    <div class="border-t bg-gray-50 p-4">
      <div class="flex space-x-2">
        <textarea
          bind:value={currentMessage}
          onkeydown={handleKeydown}
          placeholder="Type your message here"
          class="flex-1 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
          rows="2"
          disabled={isLoading}
        ></textarea>
        <button
          onclick={sendMessage}
          disabled={isLoading || !currentMessage.trim()}
          class="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {isLoading ? 'Sending...' : 'Send'}
        </button>
      </div>
    </div>
  </div>
</main>

<style>
  @keyframes bounce {
    0%, 80%, 100% {
      transform: translateY(0);
    }
    40% {
      transform: translateY(-10px);
    }
  }
  
  .animate-bounce {
    animation: bounce 1s infinite;
  }
</style>