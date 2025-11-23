import { useEffect, useState } from "react";
import axiosInstance from "@/src/shared/lib/axios";

export type ApiSkillItem = {
  id: number;
  course: string;
  skill: {
    id: number;
    name: string;
  };
  level: number;
};

export type ApiRecommendedForSpecialty = {
  id: number;
  specialty: {
    id: number;
    name: string;
    demandCoefficient: string;
    description: string;
    requiredSkills: {
      id: number;
      specialty: string;
      skill: {
        id: number;
        name: string;
      };
      level: number;
    }[];
    recommendedCourses: string[];
  };
  course: string;
  coverage: number;
};

export type ApiSubcourse = {
  course: {
    id: number;
    title: string;
    description: string | null;
    difficultyLevels: string[] | null;
    hoursPerWeek: number;
    infoUrl: string | null;
    type: string;
    skills: ApiSkillItem[];
  };
  isRecommended: boolean;
};

export type ApiCourse = {
  id: number;
  title: string;
  description: string | null;
  difficultyLevels: string[] | null;
  hoursPerWeek: number;
  infoUrl: string | null;
  type: string;
  parentCourse: string | null;
  subcourses: ApiSubcourse[];
  skills: ApiSkillItem[];
  recommendedForSpecialties: ApiRecommendedForSpecialty[];
};

type UseGetCourseResult = {
  data: ApiCourse[] | null;
  loading: boolean;
  error: Error | null;
  refetch: () => Promise<void>;
};

export const useGetCourse = (): UseGetCourseResult => {
  const [data, setData] = useState<ApiCourse[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const fetchData = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await axiosInstance.get<ApiCourse[]>(`/courses`, {
        params: { specialtyId: 1 },
      });
      setData(response.data);
    } catch (e: unknown) {
      if (e instanceof Error) {
        setError(e);
      } else {
        setError(new Error("Unknown error"));
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
     
  }, []);

  return {
    data,
    loading,
    error,
    refetch: fetchData,
  };
};

