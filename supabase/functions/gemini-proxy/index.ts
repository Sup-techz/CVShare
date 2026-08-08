// Supabase Edge Function: gemini-proxy
// Deploy in Supabase Dashboard → Edge Functions → New Function → name: "gemini-proxy"
// Set secret in Supabase dashboard: GEMINI_API_KEY

import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const GEMINI_API_KEY = Deno.env.get("GEMINI_API_KEY");
const GEMINI_BASE = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

serve(async (req) => {
  // Handle CORS preflight
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    const { operation, payload } = await req.json();

    let requestBody;

    if (operation === "improve-text") {
      // ── Improve CV text ────────────────────────────────────────────────────
      const { text, context } = payload;
      const contextMap = {
        summary: "executive summary / professional profile section of a CV",
        experience: "work experience bullet point in a CV",
        project: "project description in a CV",
        achievement: "achievement in a CV",
        general: "section of a professional CV",
      };
      const section = contextMap[context] || contextMap.general;

      requestBody = {
        contents: [{
          parts: [{
            text: `You are an expert CV/resume writer. Rewrite the following text for the ${section}.
Make it:
- Highly professional and impactful
- Start with a strong action verb
- Include quantifiable achievements where possible
- ATS-friendly with relevant keywords
- Concise (1-3 sentences max)
- Return ONLY the improved text, no explanations

Original text: "${text}"`
          }]
        }]
      };

    } else if (operation === "parse-document") {
      // ── Parse document image (OCR via Vision) ─────────────────────────────
      const { base64, mimeType } = payload;

      requestBody = {
        contents: [{
          parts: [
            { inline_data: { mime_type: mimeType, data: base64 } },
            {
              text: `Analyze this document image. Extract information and return ONLY valid JSON:
{
  "type": "document type",
  "confidence": number 85-99,
  "extractedData": {
    "title": "title or position",
    "company": "organization name",
    "role": "job role or course",
    "duration": "date range",
    "date": "issue date",
    "issuer": "issuing authority",
    "credentialId": "certificate ID if visible",
    "skills": ["skill1", "skill2"],
    "achievements": ["key achievement"]
  }
}
Return ONLY valid JSON, no markdown.`
            }
          ]
        }]
      };

    } else if (operation === "parse-job") {
      // ── Parse job posting ─────────────────────────────────────────────────
      const { text } = payload;

      requestBody = {
        contents: [{
          parts: [{
            text: `Analyze this job posting and return ONLY valid JSON:
{
  "jobTitle": "exact job title",
  "company": "company name",
  "requiredSkills": ["skill1", "skill2"],
  "experienceYears": "e.g. 3+ years",
  "keyKeywords": ["keyword1", "keyword2"],
  "rawRequirements": "brief 1-2 sentence summary"
}

Job posting: "${text}"
Return ONLY valid JSON, no markdown.`
          }]
        }]
      };

    } else {
      return new Response(JSON.stringify({ error: "Unknown operation" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // Call Gemini API server-side (key never leaves the server)
    const geminiRes = await fetch(`${GEMINI_BASE}?key=${GEMINI_API_KEY}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(requestBody),
    });

    if (!geminiRes.ok) {
      const err = await geminiRes.text();
      throw new Error(`Gemini API error: ${err}`);
    }

    const geminiData = await geminiRes.json();
    const text = geminiData.candidates?.[0]?.content?.parts?.[0]?.text ?? "";

    return new Response(JSON.stringify({ result: text }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });

  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
