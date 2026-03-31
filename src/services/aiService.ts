import Groq from 'groq-sdk';
import dotenv from 'dotenv';
dotenv.config();

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

export const getChatbotResponse = async (context: string, message: string): Promise<string> => {
  try {
    const prompt = `
You are CareVault, an intelligent medical assistant. 
Use the following patient medical context to answer their question.
Do NOT give medical advice, but explain their diagnosis, medicines, and reports clearly.

Patient Context:
${context}

Patient Question: ${message}
`;

    const chatCompletion = await groq.chat.completions.create({
      messages: [{ role: 'user', content: prompt }],
      model: 'llama-3.1-8b-instant', // Make sure this model is available
    });

    return chatCompletion.choices[0]?.message?.content || 'Sorry, I could not generate a response.';
  } catch (error) {
    console.error('AI Service Error:', error);
    throw new Error('Failed to communicate with AI service');
  }
};

export const extractStructuredData = async (text: string): Promise<any> => {
  try {
    const prompt = `
You are a Medical Data Recovery Expert. 
Below is a RAW OCR output from a handwritten prescription which is extremely noisy and full of typos.
TASK: Use your deep medical knowledge to "hallucinate" the correct medical terms from the garbage text.
EXAMPLES: 
- "Peplic Udo" -> "Peptic Ulcer"
- "Parfoparele" -> "Pantoprazole"
- "Toit Orlistat" -> "Tablet"
- "Tabak" -> "Tablet"

Provide output ONLY as valid JSON matching this schema:
{
  "patientName": "string",
  "age": number,
  "gender": "string",
  "diagnosis": "string",
  "hospitalName": "string",
  "medications": [
    { "name": "string", "dosage": "string", "notes": "string" }
  ],
  "tests": ["string"],
  "vitals": { 
    "bp": "string", 
    "glucose": "string", 
    "temperature": "string",
    "weight": "string"
  },
  "visitDate": "YYYY-MM-DD"
}

Raw OCR Text:
${text}
`;

    const completion = await groq.chat.completions.create({
      messages: [{ role: 'user', content: prompt }],
      model: 'llama-3.1-8b-instant',
    });

    const responseContent = completion.choices[0]?.message?.content || '{}';
    // attempt to parse JSON
    const jsonStr = responseContent.replace(/```json/g, '').replace(/```/g, '').trim();
    return JSON.parse(jsonStr);
  } catch (error) {
    console.error('Structured Data Extraction Error:', error);
    return {};
  }
};
