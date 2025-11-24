import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import { omitEmpty } from "../../../../lib/omit-empties";
import { api } from "../../../../axios";
import { toast } from "sonner";
import { isAxiosError } from "axios";

type TSocialLoginBody = {
  user_id: string;
  access_token: string;
  user_role:string;
}

export const useSocialLogin = () => {
  const navigate = useNavigate();

  return useMutation({
    mutationKey: ["/social/verify"],
    mutationFn: (body: TSocialLoginBody) => {
      const data = omitEmpty({ ...body, user_role: "voter" });
      return api.post("/social/verify", data);
    },
    onSuccess: (res) => {
      const {
        data: { data },
      } = res;

      const { token } = data;

      if (token) {
        localStorage.setItem("token", token);
        navigate({ to: "/", replace: true });
      } else {
        toast.error("Invalid response from server");
      }
    },
    onError: (error) => {
      const fallback = "Failed to login with social account.";

      if (isAxiosError(error)) {
        toast.error(error.response?.data.message || error.message || fallback);
      } else {
        toast.error("Something went wrong");
      }
    },
  });
};
