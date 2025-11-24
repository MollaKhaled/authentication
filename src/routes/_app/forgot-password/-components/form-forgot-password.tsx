import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "../../../../components/ui/form";
import { Input } from "../../../../components/ui/input";
import { Button } from "../../../../components/ui/button";

import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "../../../../components/ui/card";

import { FormSchema, type TFormSchema } from "../-type";
import { useForgotPassword } from "../-api/use-forgot-password";

export default function FormForgotPassword() {
  const { mutate: forgotPassword, status } = useForgotPassword();

  const form = useForm<TFormSchema>({
    resolver: zodResolver(FormSchema),
  });

  const { control, handleSubmit } = form;

  function onSubmit(values: TFormSchema) {
    forgotPassword({
      email: values.email,
      redirect_url: `${window.location.origin}`,
    });
  }

  return (
    <div className="max-w-2xl mx-auto py-10">
      <Card>
        <CardHeader className="text-center">
          <CardTitle>Forgot Password</CardTitle>
          <CardDescription>Please provide your email to reset your password.</CardDescription>
        </CardHeader>

        <CardContent>
          <Form {...form}>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">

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

     
                <Button
                  type="submit"
                  className="w-full"
                  loading={status === "pending"}
                >
                  Submit
                </Button>
             

            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
