# AI Prompts Used

## 1. Backend Generation (Cloudflare Worker)
**Prompt:**
"I am building a Cloudflare Worker for a job interview assignment. The app is a 'Security Log Analyzer'. Please write the code for a src/index.js Worker using the cloudflare/workers-ai library.
1. Model: Use the Llama 3.3 model compatible with Cloudflare Workers.
2. Function: The worker should accept a POST request containing a raw text string (a server log or HTTP request).
3. System Prompt: Tell the AI it is a 'Senior Security Analyst'. It should analyze the log, identify if it is malicious (SQL Injection, XSS, etc.), explain why, and suggest a simple regex rule to block it.
4. Config: Write the wrangler.toml file.
5. CORS: Ensure strict CORS headers so only my frontend can access it."

## 2. Frontend Generation (UI)
**Prompt:**
"Create a single HTML file (index.html) for the frontend.
1. Design: Make it look like a 'Hacker Terminal' (dark mode, green text, monospace font).
2. Input: A large text area to paste a 'Suspicious Log Entry'.
3. Action: A button that says 'Analyze Threat'.
4. Logic: When clicked, send the text to my Worker URL, wait for the response, and type the AI's analysis out character-by-character.
5. State: Keep a list of 'Recent Scans' on the side so I can click them to see previous results (this fulfills the 'Memory' requirement)."

## 3. Debugging & Refinement
**Prompt:**
"The worker is returning a 500 error with 'No such model'. Please provide the correct model ID for Llama 3.3 on Cloudflare Workers AI and update the fetch code to handle the response format correctly."