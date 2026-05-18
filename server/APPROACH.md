This project implements a chat-based layout editing agent that allows users to modify a design layout using natural language instructions.

The system converts user input into structured actions and applies them to a JSON-based layout representation.

Architecture:

The application is split into two main parts:

1. Frontend (React + Vite)
Chat interface for user interaction
JSON viewer for layout inspection
Wireframe preview for visual feedback
Custom hook (useLayoutAgent) to manage:
chat state
layout state
API communication


2. Backend (Node.js + Express)
/api/chat endpoint processes user instructions
LLM integration for intent parsing
Deterministic transformation engine
JSON validation layer for safety

🔄 Processing Flow
User Input
   ↓
LLM (Intent Extraction)
   ↓
JSON Actions (structured)
   ↓
Validation (jsonValidator)
   ↓
Transformation Engine
   ↓
Updated Layout JSON
   ↓
Frontend Rendering


LLM Integration
Uses OpenAI API to convert natural language into structured JSON actions
A strict systemPrompt ensures:
consistent schema
no extra text
predictable outputs


Layout Transformations

Core transformations are implemented deterministically:
moveNode → updates x/y position
scaleNode → modifies width/height
resizeArtboard → changes canvas dimensions

This ensures:
consistency
testability
independence from LLM errors


Validation Layer

A jsonValidator ensures:
correct action types
required fields are present
safe fallback for invalid LLM outputs
If validation fails → system ignores actions instead of crashing.