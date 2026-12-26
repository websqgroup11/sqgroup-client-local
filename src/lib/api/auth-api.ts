import { apiClient } from "./api-client";
import type {
  ProfileResponse,
  UserProfile,
} from "@/types/auth.types";

export const authApi = {
  async getProfile(): Promise<UserProfile> {
    const response = await apiClient<ProfileResponse>(
      "/auth/profile"
    );

    return response.data;
  },
};