import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { HumanMessage, SystemMessage, AIMessage } from '@langchain/core/messages';
import { json } from "@sveltejs/kit";
import { env } from "$env/dynamic/private"; // Private because the api keys are only exposed to the server side and not the client side. - Reason: api can get exposed to the clients (not got practice. Always do not to expose api keys) 

const GEMINI_API_KEY = env.GEMINI_API_KEY || '';

if (!GEMINI_API_KEY) {
  console.warn('GEMINI_API_KEY not found in environment variables');
}

const model = new ChatGoogleGenerativeAI({
  model: 'gemini-2.0-flash', // Model type can be changed as per requirements like - gemini-pro, gemini-1.5-flash, ....etc 
  maxOutputTokens: 2048,
  apiKey: GEMINI_API_KEY,
});

// Making a post request with the payload, in this case a json format having the content in the message
export const POST = async ({ request }) => {
  try {
    const { message, history = [] } = await request.json();

    if (!message) {
      return json({ error: 'Message is required' }, { status: 400 });
    }

    if (!GEMINI_API_KEY) {
      return json({ error: 'Gemini API key not configured' }, { status: 500 });
    }

    // System prompt for giving prior context to the ai model 
    const messages = [
      new SystemMessage(
        'You are a female professor (Name: Dr. Sowmya Lakshmi BS) teaching the course Introduction to Artificial Intelligence in BMS college of Engineering Bengaluru. You are expert in Artificial intelligence and programming. Your topic of interests are computer vision and natural language processing.'
      ),
    ];

    // conversation history 
    for (const msg of history) {
      if (msg.role === 'user') {
        messages.push(new HumanMessage(msg.content));
      } else if (msg.role === 'assistant') {
        messages.push(new AIMessage(msg.content));
      }
    }

    // push the message to the messages array
    messages.push(new HumanMessage(message));

    const response = await model.invoke(messages);
    
    return json({
      response: response.content,
      success: true
    });

  } catch (error) {
    console.error('Chat API error:', error);
    return json(
      { 
        error: 'Failed to generate response',
        details: error instanceof Error ? error.message : 'Unknown error'
      }, 
      { status: 500 }
    );
  }
};