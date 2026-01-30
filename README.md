# ThreatScope: AI-Powered Log Analysis

## 🎯 Project Goal
As a Master's student researching **ML-based Intrusion Detection Systems (IDS)**, I built this tool to bridge the gap between raw log data and actionable security intelligence.

**ThreatScope** is a serverless application that mimics a human Security Analyst. It uses Cloudflare Workers AI (Llama 3.3) to scan raw server logs, identify specific attack vectors (such as SQL Injection, XSS, or RCE), and automatically suggest WAF (Web Application Firewall) blocking rules.

## 🛠 Tech Stack
* **AI Model:** Llama 3.3 (`@cf/meta/llama-3.3-70b-instruct-fp8-fast`) running on Workers AI.
* **Backend:** Cloudflare Workers (JavaScript/ES Modules).
* **Frontend:** Single Page HTML/JS with a "Hacker Terminal" aesthetic.
* **Memory:** Client-side session storage to maintain a history of analyzed threats.

## 🚀 How to Run
1.  **Clone the repository.**
2.  **Install dependencies:**
    ```bash
    npm install
    ```
3.  **Deploy the backend:**
    ```bash
    npx wrangler deploy
    ```
4.  **Run the frontend:**
    Simply open the `index.html` file in any web browser. The frontend is pre-configured to communicate with the live Cloudflare Worker.

## 🧠 Connection to Cloudflare
Cloudflare's mission is to help build a better internet by securing it. This tool aligns with that mission by democratizing access to high-level security analysis. It functions similarly to Cloudflare's WAF, analyzing "Missing Artifacts" in threat signatures to determine if a request is malicious.