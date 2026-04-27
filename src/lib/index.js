// place files you want to import through the `$lib` alias in this folder.

import { env } from "$env/dynamic/public";

import { ChatGoogleGenerativeAI } from "@langchain/google-genai";

/*
Here I am creating and instance of ChatGoogleGenerative AI
Model: "gemini-2.0-flash" or any other model as per requirements
temperature: don't know for now
*/
const llm = new ChatGoogleGenerativeAI({
    model: "gemini-2.0-flash",
    temperature: 0,
    apiKey: env.PUBLIC_GOOGLE_API_KEY,
});

export { llm };