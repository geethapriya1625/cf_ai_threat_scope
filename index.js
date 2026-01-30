export default {
  async fetch(request, env) {
    // 1. DEFINE THE PERMISSION SLIP (CORS Headers)
    const corsHeaders = {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    };

    // 2. Handle the "Pre-check"
    if (request.method === "OPTIONS") {
      return new Response(null, { headers: corsHeaders });
    }

    // 3. Ensure it is a POST request
    if (request.method !== "POST") {
      return new Response("Send a POST request.", { 
        status: 405, 
        headers: corsHeaders 
      });
    }

    try {
      const { logEntry } = await request.json();

      const messages = [
        { role: "system", content: "You are a Senior Security Analyst. Analyze the following server log. Identify if it is malicious, explain why, and suggest a blocking rule." },
        { role: "user", content: logEntry }
      ];

      // 4. Run the AI (UPDATED MODEL NAME HERE)
      // We switched to 'fp8-fast' which is the correct ID for Llama 3.3 on Cloudflare
      const response = await env.AI.run("@cf/meta/llama-3.3-70b-instruct-fp8-fast", { messages });

      // 5. Send success response
      return new Response(JSON.stringify(response), {
        headers: {
          "Content-Type": "application/json",
          ...corsHeaders
        }
      });

    } catch (e) {
      // 6. Send error response
      return new Response(JSON.stringify({ error: e.message }), { 
        status: 500,
        headers: corsHeaders 
      });
    }
  }
};