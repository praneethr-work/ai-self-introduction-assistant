/*
In this es module I am creating the functionality of persistance chats
using langgraph 
*/

// First I need to import llm object from index.js
import { llm } from "$lib";

// For user msg
import { HumanMessage, AIMessage, SystemMessage } from "@langchain/core/messages"

import {
    START, // Start node
    END, // End node
    MessagesAnnotation, // Don't know exactly for what
    StateGraph, // Manage the state of each message request
    MemorySaver, // For persistance
} from "@langchain/langgraph";

// Function that calls the model
async function callModel(state){
    const messages = (state.messages || []).map((msg) => {
        if (msg.role === "user") return new HumanMessage(msg.content);
        if (msg.role === "assistant") return new AIMessage(msg.content);
        if (msg.role === "system") return new SystemMessage(msg.content);
        return null;
    }).filter(Boolean);
    const response = await llm.invoke(messages);
    return { messages: [...messages, response] };
}

// Graph
const workflow = new StateGraph(MessagesAnnotation)
    .addNode("model", callModel)
    .addEdge(START, "model")
    .addEdge("model", END);

export { callModel, workflow }