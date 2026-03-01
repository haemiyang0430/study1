
import { GoogleGenAI, Type } from "@google/genai";
import { Category } from "./types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getScoldingMessage = async (taskTitle: string, age: number): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `사용자(나이: ${age}세)가 학습 스케줄 "${taskTitle}"을(를) 시작할 시간이 10분 지났습니다. ${age}세에 맞는 수준의 언어와 톤으로 정신이 번쩍 드는 독한 쓴소리를 한국어로 해주세요. 50자 이내.`,
    });
    return response.text || "지금 시작하지 않으면 당신의 미래는 없습니다. 당장 공부 시작하세요.";
  } catch (error) {
    return "지금 안 하면 미래의 네가 울고 있을걸? 당장 공부 버튼을 누르세요!";
  }
};

export const getDailyEncouragement = async (completedCount: number, totalCount: number, age: number): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `오늘 학습 목표 ${totalCount}개 중 ${completedCount}개를 달성한 ${age}세 사용자에게 상황에 맞는 격려나 조언을 한국어로 해주세요. 나이에 맞는 친근함 정도를 조절하세요. 40자 이내.`,
    });
    return response.text || "조금만 더 힘내세요! 보상이 기다리고 있습니다.";
  } catch (error) {
    return "꾸준함이 실력을 만듭니다. 오늘도 고생 많았어요!";
  }
};

export const getInStudyFeedback = async (taskTitle: string, elapsedMinutes: number, age: number): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `사용자(${age}세)가 "${taskTitle}" 공부를 시작한 지 ${elapsedMinutes}분이 지났습니다. ${age}세 아이나 학생, 혹은 성인에게 맞는 적절한 피드백을 한국어로 40자 이내로 해주세요. (예: 집중력이 흐려질 때야, 자세를 고쳐앉아라 등)`,
    });
    return response.text || "가디언이 당신의 집중력을 지켜보고 있습니다. 계속 정진하세요.";
  } catch (error) {
    return "집중력이 실력을 만듭니다. 조금만 더 힘내세요!";
  }
};

export const generateDetailedPlan = async (goalTitle: string, type: 'YEARLY' | 'MONTHLY' | 'WEEKLY', age: number): Promise<string[]> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `${age}세 사용자의 ${type === 'YEARLY' ? '연간' : type === 'MONTHLY' ? '월간' : '주간'} 목표는 "${goalTitle}"입니다. ${age}세의 인지 능력과 학습 수준에 맞춰 실천 가능한 세부 계획 5가지를 한국어로 짜주세요.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            plans: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "5가지 세부 계획 리스트"
            }
          },
          required: ["plans"]
        }
      }
    });
    const result = JSON.parse(response.text || '{"plans":[]}');
    return result.plans;
  } catch (error) {
    console.error("AI Planning Error:", error);
    return ["나이에 맞는 집중 학습 계획", "복습 습관 들이기", "오답 노트 정리"];
  }
};

export const getAiRecommendedTasks = async (age: number): Promise<any[]> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `${age}세 학생/성인에게 지금 가장 추천할 만한 구체적인 학습 과제 3가지를 추천해주세요. 과목명은 '국어', '수학', '영어', '과학', '사회', '기타' 중 하나여야 합니다.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              category: { type: Type.STRING, enum: ['국어', '수학', '영어', '과학', '사회', '기타'] },
              durationMinutes: { type: Type.NUMBER }
            },
            required: ["title", "category", "durationMinutes"]
          }
        }
      }
    });
    return JSON.parse(response.text || "[]");
  } catch (error) {
    return [];
  }
};
