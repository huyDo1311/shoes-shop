import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useNavigate, useSearchParams } from "react-router-dom";
import { toast } from "sonner";
import RenderFormField from '@/components/shared/RenderFormField';
import { Form } from '@/components/ui/form';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { useMutation } from "@tanstack/react-query";
import authApi from "@/apis/auth.api";

const VerifyEmail = () => {
  const [searchParams] = useSearchParams();
  const email = searchParams.get("email") || "";
  const navigate = useNavigate();

  const VerifySchema = z.object({
    code: z.string().min(1, "OTP Code is required"),
  });

  type VerifyType = z.infer<typeof VerifySchema>;

  const form = useForm<VerifyType>({
    resolver: zodResolver(VerifySchema),
    defaultValues: {
      code: "",
    }
  });

  const verifyEmailMutation = useMutation({
    mutationFn: (body: { email: string; code: string }) => authApi.verifyEmail(body)
  });

  const submit = async (data: VerifyType) => {
    if (!email) {
      toast.error("Email not found. Please back to sign up.");
      return;
    }
    
    try {
      await verifyEmailMutation.mutateAsync({ email, code: data.code }, {
        onSuccess: (res: any) => {
          toast.success(res.data?.message || "Email verification successful");
          navigate("/sign-in");
        },
        onError: (error: any) => {
          toast.error(error?.response?.data?.message || "Verify failed");
        }
      });
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <section className="py-8">
      <div className="max-w-xl w-full mx-auto">
        <Card className="w-full">
          <CardHeader>
            <CardTitle className="text-xl">Verify Email</CardTitle>
            <CardDescription>
              We've sent an OTP code to <span className="font-semibold">{email}</span>. Enter it below to activate your account.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(submit)}
                className="grid gap-4 text-left"
                noValidate
              >
                <div className="grid gap-2">
                  <RenderFormField
                    name="code"
                    title="OTP Code"
                    type="input"
                    inputType="text"
                    placeholder="Enter your OTP code"
                    control={form.control}
                  />
                </div>
                <div className="flex items-center gap-2 mt-2">
                  <Button type="submit" className="w-full" disabled={verifyEmailMutation.isPending}>
                    Verify
                  </Button>
                </div>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default VerifyEmail;
