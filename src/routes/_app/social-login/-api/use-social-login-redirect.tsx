import { useQuery, type UseQueryOptions } from "@tanstack/react-query";
import { api } from "../../../../axios";

type RedirectResponse = {
  success: boolean;
  data: {
    redirect_url: string;
  }
}

type TProps = {
  provider: string;
  options?:Omit<
  UseQueryOptions<RedirectResponse,
  Error, RedirectResponse,
  ["social-login-redirect", string]
  >,
  "queryKey" | "queryFn">;
}

export const useSocialLoginRedirect = ({provider, options}:TProps) => {
  return useQuery({
    ...options,
    enabled: !!provider,
    queryKey: ["social-login-redirect", provider],
    queryFn: async () => {
      const response = await api.get(`/social/${provider}/redirect`);
      return response.data as RedirectResponse;
    },
  });

};