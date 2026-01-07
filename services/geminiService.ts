
import { GoogleGenAI, Type } from "@google/genai";

const API_KEY = process.env.API_KEY;

export const analyzeFaceAndRecommend = async (imageDataBase64: string): Promise<any> => {
  // Always create a new instance to ensure the most recent API key state if applicable
  const ai = new GoogleGenAI({ apiKey: API_KEY! });
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: [
        {
          role: 'user',
          parts: [
            { inlineData: { data: imageDataBase64, mimeType: 'image/jpeg' } },
            { text: "分析这张照片中的人脸特征（脸型、五官、发质潜力），并推荐3个适合的发型。请用 JSON 格式返回，包含 faceType, skinTone, and recommendations (array of {name, style, reason, matchScore})." }
          ]
        }
      ],
      config: {
        thinkingConfig: { thinkingBudget: 0 }, // Disable thinking for faster response and to avoid proxy timeouts
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            faceType: { type: Type.STRING },
            skinTone: { type: Type.STRING },
            recommendations: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  style: { type: Type.STRING },
                  reason: { type: Type.STRING },
                  matchScore: { type: Type.NUMBER }
                }
              }
            }
          }
        }
      }
    });

    if (!response.text) {
      throw new Error("Empty response from AI");
    }

    return JSON.parse(response.text);
  } catch (error: any) {
    console.error("Gemini Analysis Error:", error);
    // Re-throw with a cleaner message if it's a known RPC error
    if (error.message?.includes("Rpc failed") || error.message?.includes("xhr error")) {
      throw new Error("模型响应超时或网络错误，请尝试上传更小的图片或稍后重试。");
    }
    throw error;
  }
};

export const generateHairstyle = async (
  baseImage: string | null,
  prompt: string,
  config: { length: string; color: string }
): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: API_KEY! });
  
  const fullPrompt = `作为一个顶级发型设计师，根据提供的面部照片（如果有）生成一个新的发型预览。
  要求：${prompt}。
  发型长度：${config.length}。
  主色调：${config.color}。
  输出必须是一张高清的、真实的肖像效果图，背景简洁。`;

  const parts: any[] = [{ text: fullPrompt }];
  if (baseImage) {
    parts.unshift({
      inlineData: { data: baseImage, mimeType: 'image/jpeg' }
    });
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: [{ role: 'user', parts: parts }],
      config: {
        imageConfig: {
          aspectRatio: "3:4"
        }
      }
    });

    const candidate = response.candidates?.[0];
    if (!candidate?.content?.parts) {
      throw new Error("No image generated");
    }

    for (const part of candidate.content.parts) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }

    throw new Error("Failed to find image data in response");
  } catch (error) {
    console.error("Gemini Generation Error:", error);
    throw error;
  }
};
