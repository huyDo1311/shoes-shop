import UserForm from "@/components/shared/UserForm";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Link } from "react-router-dom";
import { toast } from "sonner";
import { useAuth } from "@/hooks/useAuth";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import userApi from "@/apis/user.api";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { userSchema, type UserFormType } from "@/types/user.type";
import { useEffect } from "react";
import { Loader2 } from "lucide-react";

const UserProfile = () => {
  const { currentUser } = useAuth();
  const email = currentUser?.email;
  const queryClient = useQueryClient();

  const form = useForm<UserFormType>({
    resolver: zodResolver(userSchema),
    defaultValues: {
      email: email || "",
      userName: "",
      phone: "",
      address: "",
      avatar: "",
    },
  });

  const { data: fetchedUserInfo, isLoading, isError } = useQuery({
    queryKey: ["userInfo", email],
    queryFn: () => userApi.getUserInfo({ email: email as string }),
    enabled: !!email,
  });

  const userData = fetchedUserInfo?.data?.data;

  useEffect(() => {
    if (userData) {
      form.reset({
        email: userData.email || "",
        userName: userData.userName || "",
        phone: userData.phone || "",
        address: userData.address || "",
        avatar: userData.avatar || "",
      });
    }
  }, [userData, form]);

  const updateMutation = useMutation({
    mutationFn: (body: UserFormType) => userApi.updateUserInfo(body),
    onSuccess: () => {
      toast.success("Successfully updated your profile!");
      queryClient.invalidateQueries({ queryKey: ["userInfo", email] });
    },
    onError: (error: any) => {
      toast.error(error?.response?.data?.message || "Failed to update profile");
    },
  });

  const handleSubmit = (formValue: UserFormType) => {
    updateMutation.mutate({ ...formValue, email: email as string });
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-40">
        <Loader2 className="animate-spin w-8 h-8 text-primary" />
      </div>
    );
  }

  if (isError) {
    return <div className="text-center text-red-500 py-10">Error loading profile data.</div>;
  }

  return (
    <section className="py-8">
      <Card className="max-w-xl w-full mx-auto shadow-sm dark:bg-black/20">
        <CardHeader>
          <CardTitle>Your Information</CardTitle>
          <CardDescription>
            Review and update your contact specifics and default shipping address.
          </CardDescription>
          <CardContent className="pt-6">
            <div className="mb-6 flex items-center gap-4">
              <img
                src={userData?.avatar || "/user.png"}
                alt="user"
                className="object-cover size-24 rounded-full border shadow-sm"
              />
              <div className="flex flex-col gap-1">
                <span className="font-semibold text-lg">{userData?.userName || "User"}</span>
                <Link
                  to={"/user/update-avatar"}
                  className="text-sm font-medium text-indigo-500 hover:underline transition-all"
                >
                  Change your profile picture
                </Link>
              </div>
            </div>
            <UserForm
              form={form}
              onSubmit={handleSubmit}
              isPending={updateMutation.isPending}
              isRegister={false}
            />
          </CardContent>
        </CardHeader>
      </Card>
    </section>
  );
};

export default UserProfile;
