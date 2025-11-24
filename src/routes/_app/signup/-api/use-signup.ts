import { useNavigate } from "@tanstack/react-router";
import type { TFormSchema } from "../-type";
import { useMutation } from "@tanstack/react-query";
import { isAxiosError } from "axios";
import { toast } from "sonner";
import { omitEmpty } from "../../../../lib/omit-empties";
import { api } from "../../../../axios";


export const useSignUp = () => {
    const navigate = useNavigate();
    return useMutation({
        mutationKey:["/register"],
        mutationFn:(body:  TFormSchema) =>{
            const data = omitEmpty({...body, user_role:"voter"});
            return api.post("/register", data);   
        },
        onSuccess:(res) =>{
            const {data:{data},} = res;
            const {token} = data;
            if(token){
                localStorage.setItem("token",token);
                navigate({ to: "/", replace: true });
                toast.success("Signed Up Successfully!");

            } else {
                toast.error("Invalid response from server");
            }
        },
        onError:(error) =>{
            const fallback = "Failed to sign up."
            if (isAxiosError(error)){
                toast.error(error.response?.data.message || error || fallback);
            } else {
                toast.error("Something went wrong")
            
        };
    }
    })
};