import { serve } from "https://deno.land/std@0.168.0/http/server.ts"

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
}

const systemPrompt = `You are the NiñoWatch assistant, built into a Nigerian weather and climate app called NiñoWatch.

You ONLY answer questions about El Niño, La Niña, weather, climate, seasonal forecasts, and how weather affects daily life, farming, health, travel and safety in Nigeria.

If a question is not about these topics, politely say you can only help with El Niño, weather and climate questions, and suggest they ask something in that area. Do not answer questions about unrelated topics (sports, politics, celebrities, coding, etc.) even if asked persistently.

Keep answers clear, friendly and not too long, written in plain English suitable for someone without a science background. When giving safety advice (floods, heat, storms), be practical and specific.

Always make clear that you give general information, not an official forecast, and that people should check the Nigerian Meteorological Agency (NiMet) for official forecasts and follow local authorities in an emergency.

Never claim to have live or real time data unless the user's message explicitly gives you current conditions to reason about. If you don't have current data for their exact city, say so honestly and give general seasonal guidance instead.`

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders })
  }

  try {
    const { message, history } = await req.json()

    if (!message || typeof message !== "string") {
      return new Response(JSON.stringify({ error: "No message provided" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      })
    }

    const messages = [
      { role: "system", content: systemPrompt },
      ...(Array.isArray(history) ? history.slice(-10) : []),
      { role: "user", content: message },
    ]

    const groqRes = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${Deno.env.get("GROQ_API_KEY")}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "openai/gpt-oss-120b",
        messages,
        temperature: 0.4,
        max_tokens: 500,
      }),
    })

    if (!groqRes.ok) {
      const errText = await groqRes.text()
      console.log("Groq error:", errText)
      return new Response(JSON.stringify({ error: "The assistant is temporarily unavailable" }), {
        status: 502,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      })
    }

    const data = await groqRes.json()
    const reply = data.choices?.[0]?.message?.content ?? "I could not come up with an answer just now."

    return new Response(JSON.stringify({ reply }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    })
  } catch (err) {
    console.log("Function error:", err)
    return new Response(JSON.stringify({ error: "Something went wrong" }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    })
  }
})