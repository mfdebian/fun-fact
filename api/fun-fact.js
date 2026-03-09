import { GoogleGenerativeAI } from '@google/generative-ai';

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Método no permitido' });
  }

  try {
    const { topic } = req.body;
    
    if (!topic || topic.trim().length === 0) {
      return res.status(400).json({ 
        error: 'Debes proporcionar un tema' 
      });
    }
    
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ 
      model: 'gemini-2.5-flash' 
    });
    
    const prompt = `Dame un dato curioso e interesante sobre: ${topic}. Solo el dato, máximo 2 oraciones, en español.`;
    
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const fact = response.text().trim();
    
    return res.status(200).json({ 
      topic: topic,
      fact: fact
    });
    
  } catch (error) {
    c
    console.error('Error llamando a Gemini:', error);
    return res.status(500).json({ 
      error: 'Error al generar el dato' 
    });
  }
}