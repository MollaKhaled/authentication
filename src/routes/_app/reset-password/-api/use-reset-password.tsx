import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import { api } from "../../../../axios";
import { toast } from "sonner";
import { isAxiosError } from "axios";

type TResetPasswordBody = {
  email: string;
  token: string;
  password: string;
  password_confirmation: string;
}

export const useResetPassword = () => {
  const navigate = useNavigate();

  return useMutation({
    mutationKey: ["/password/reset"],
    mutationFn: (body: TResetPasswordBody) =>
      api.post("/password/reset", body),

    onSuccess: () => {
      toast.success("Password reset successful!");
      navigate( { to :"/login", search:{code:undefined}});
    },

    onError: (error) => {
      const fallback = "Failed to reset password. Please try again.";
      if (isAxiosError(error)) {
        toast.error(error.response?.data.message || error.message || fallback);
      } else {
        toast.error("Something went wrong");
      }
    },
  });
};
