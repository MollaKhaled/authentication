import { useForm } from "react-hook-form";
import { FormSchema, type TFormSchema } from "../-type";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "../../../../components/ui/form";
import { Input } from "../../../../components/ui/input";
import { zodResolver } from "@hookform/resolvers/zod";
import { useResetPassword } from "../-api/use-reset-password";
import { useEffect } from "react";
import { Button } from "../../../../components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../../../components/ui/card";


type TProps = {
  email: string;
  token: string;
};

export default function FormResetPassword({email, token}:TProps) {
const {mutate:resetPassword, status} = useResetPassword();

  const form = useForm <TFormSchema> ({
    resolver: zodResolver(FormSchema),
  })
  const {control, handleSubmit, setValue} = form;

  useEffect(() => {
    setValue("email", email);
    setValue("token", token);
  }, [email, token, setValue]);

  function onSubmit(values:TFormSchema ) {
    resetPassword(values);
  }

  return (
    <div className="max-w-2xl mx-auto py-10">
  <Card>
    <CardHeader className="text-center">
      <CardTitle>Reset Password</CardTitle>
      <CardDescription>
        Please enter your new password below.
      </CardDescription>
    </CardHeader>

    <CardContent>
      <Form {...form}>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">

          {/* Password */}
          <FormField
            control={control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Password</FormLabel>
                <FormControl>
                  <Input
                    placeholder="Enter your password"
                    type="password"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Confirm Password */}
          <FormField
            control={control}
            name="password_confirmation"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Confirm Password</FormLabel>
                <FormControl>
                  <Input
                    placeholder="Please confirm your password"
                    type="password"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          
            <Button
              type="submit"
              className="w-full"
              loading={status === "pending"}
            >
              Update
            </Button>
        

        </form>
      </Form>
    </CardContent>
  </Card>
</div>

  )
}