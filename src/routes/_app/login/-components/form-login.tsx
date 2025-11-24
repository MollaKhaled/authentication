import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "../../../../components/ui/form";
import { Input } from "../../../../components/ui/input";
import { PasswordInput } from "../../../../components/ui/password-input";
import { Button } from "../../../../components/ui/button";
import { FaFacebook,FaGoogle } from "react-icons/fa";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,

} from "../../../../components/ui/card";
import { useLogin } from "../-api/use-login";
import { FormSchema, type TFormSchema } from "../-type";
import {  useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { useSocialLoginRedirect } from "../../social-login/-api/use-social-login-redirect";

type TProps = {
  code?:string;
}

export default function FormLogin({code}:TProps) {
  const {mutate:login, status} = useLogin();
  const form = useForm<TFormSchema>({
    resolver: zodResolver(FormSchema),
  });
   const {
    control,
    setValue,
    handleSubmit,
    formState: { errors },
  } = form;
   console.log("🚀 ~ FormLogin ~  errors:",  errors)
  
  useEffect(() => {
    if (code) {
      localStorage.setItem("event_code", String(code));
      setValue("event_code", String(code));
    }
  }, [code, setValue]);

  function onSubmit(values: TFormSchema) {
    login(values)
  }

  const [selectedProvider, setSelectedProvider] =  useState<string>("");
  const {data:redirectData} = useSocialLoginRedirect({provider:selectedProvider});


// Fetch redirect URL whenever provider changes


console.log("👉 redirectData:", redirectData);

// Only redirect when redirectData arrives
useEffect(() => {
  if (!redirectData) return;

  const redirectUrl = redirectData.data?.redirect_url;
  if (redirectUrl) {
    window.location.href = redirectUrl;
  } else {
    console.log("Failed to get redirect URL");
  }
}, [redirectData]);

// Called only when user clicks a button
const handleSocialLogin = (provider: string) => {
  setSelectedProvider(provider); // triggers fetch of redirectData
};

  return (
   <div className="max-w-2xl mx-auto py-10">
  <Card>
    <CardHeader className="text-center">
      <CardTitle>Login</CardTitle>
      <CardDescription>
        Please enter your credentials to access your account.
      </CardDescription>
    </CardHeader>

    <CardContent>
      <Form {...form}>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">

          {/* Email */}
          <FormField
            control={control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email</FormLabel>
                <FormControl>
                  <Input
                    placeholder="Please Enter Your Email"
                    type="email"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Password */}
          <FormField
            control={control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Password</FormLabel>
                <FormControl>
                  <PasswordInput
                    placeholder="Enter your password"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Forgot Password */}
          <div className="text-right -mt-4">
            <Link to="/forgot-password" className="text-sm mb-5 block">
            Forgot Password?
          </Link>
          </div>

          {/* Submit */}
          <Button
            type="submit"
            className="w-full"
            loading={status === "pending"}
          >
            Submit
          </Button>
        </form>
      </Form>
       <div className="grid grid-cols-2 gap-4 space-y-4 mt-6">
        <div className="gradient-border-1 w-full pointer-events-none">
          <Button
            type="button"
            variant="secondary"
            className="flex items-center gap-2 w-full border-0 pointer-events-auto hover:bg-rose-500/10"
            onClick={() => handleSocialLogin("google")}
            // onClick={() => setSelectedProvider("google")}
          >
            <FaGoogle /> Google
          </Button>
        </div>

        <div className="gradient-border-1 w-full pointer-events-none">
          <Button
            type="button"
            variant="secondary"
            className="flex items-center gap-2 w-full border-0 pointer-events-auto hover:bg-rose-500/10"
            onClick={() => handleSocialLogin("facebook")}
          >
            <FaFacebook /> Facebook
          </Button>
        </div>
      </div>
    </CardContent>
  </Card>
</div>

  )
}
