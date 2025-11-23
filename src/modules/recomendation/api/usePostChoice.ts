import { useState } from "react";
import axiosInstance from "@/src/shared/lib/axios";

type PatchBody = {
  courseIds: number[];
};

type UsePostChoiceResult = {
  loading: boolean;
  error: Error | null;
  sendChoice: (userId: number | string, courseIds: number[]) => Promise<void>;
};

export const usePostChoice = (): UsePostChoiceResult => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const sendChoice = async (userId: number | string, courseIds: number[]) => {
    setLoading(true);
    setError(null);

    const body: PatchBody = {
      courseIds,
    };

    try {
      await axiosInstance.patch(`/users/${userId}/courses`, body, {
        headers: {
          "Content-Type": "application/json",
        },
      });
    } catch (e: unknown) {
      const error = e instanceof Error ? e : new Error("Unknown error");
      setError(error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  return {
    loading,
    error,
    sendChoice,
  };
};

