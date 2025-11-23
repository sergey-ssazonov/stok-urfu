import { useMutation, UseMutationResult } from "@tanstack/react-query";
import axiosInstance from "@/src/shared/lib/axios";

type GigaChatRequest = {
  sessionId: string;
  messages: { role: string; content: string }[];
};

// При необходимости можно уточнить тип ответа
type GigaChatResponse = unknown;

const generateSessionId = (): string => {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }

  // Фоллбек для окружений без crypto.randomUUID
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === "x" ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
};

const postGigaChat = async (messages: string[]): Promise<GigaChatResponse> => {
  const payload: GigaChatRequest = {
    sessionId: generateSessionId(),
    messages: [{ role: "user", content: messages[0] }],
  };

  const { data } = await axiosInstance.post<GigaChatResponse>("/gigachat/chat", payload, {
    headers: {
      "Content-Type": "application/json",
    },
  });

  return data;
};

export const usePostGigaChat = (): UseMutationResult<
  GigaChatResponse,
  Error,
  string[],
  unknown
> => {
  return useMutation<GigaChatResponse, Error, string[], unknown>({
    mutationFn: postGigaChat,
  });
};

