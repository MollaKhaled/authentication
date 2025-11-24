import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "../../../../components/ui/form";
import { Input } from "../../../../components/ui/input";
import { PasswordInput } from "../../../../components/ui/password-input";
import { Button } from "../../../../components/ui/button";
import { FormSchema, type TFormSchema } from "../-type";

// Import your Card components
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "../../../../components/ui/card";   
import { useSignUp } from "../-api";
import { useEffect } from "react";

type TProps = {
  code?:string
}

export default function FormSignUp({code}:TProps) {
  const {mutate:signup,status} = useSignUp();
  

  console.log("🚀 ~ FormSignUp ~ FormSignUp:", FormSignUp)
  const form = useForm<TFormSchema>({
    resolver: zodResolver(FormSchema),
  })

  const {control, setValue, handleSubmit} = form;
  useEffect(()=>{
    if(code){
      setValue("event_code", String(code));
    }
  },[code,setValue])

   function onSubmit(values: TFormSchema) {
    console.log("👉 ~ onSubmit ~ values:", values);
    signup(values);

  }

  return (
    <div className="max-w-2xl mx-auto py-10">
      <Card>
        <CardHeader className="text-center">
          <CardTitle>Sign Up</CardTitle>
          <CardDescription>Please fill in the information below to create an account.</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">

              <FormField
                control={control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Name</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Please Enter Your Name"
                        type="text"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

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
                <Button type="submit" className="w-full" loading={status == "pending"}>
                  Submit
                </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  )
}
