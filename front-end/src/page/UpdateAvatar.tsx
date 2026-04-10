import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "sonner";
import { useAuth } from "@/hooks/useAuth";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import userApi from "@/apis/user.api";
import { fileAPI } from "@/apis/uploadfile.api";
import { Loader2, UploadCloud } from "lucide-react";
import { useNavigate } from "react-router-dom";

const UpdateAvatar = () => {
  const { currentUser } = useAuth();
  const email = currentUser?.email;
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewURL, setPreviewURL] = useState<string | null>(null);

  const { data: fetchedUserInfo, isLoading } = useQuery({
    queryKey: ["userInfo", email],
    queryFn: () => userApi.getUserInfo({ email: email as string }),
    enabled: !!email,
  });

  const userData = fetchedUserInfo?.data?.data;

  const uploadFileMutation = useMutation({
    mutationFn: (file: File) => fileAPI.uploadFile(file),
  });

  const updateMutation = useMutation({
    mutationFn: (body: any) => userApi.updateUserInfo(body),
    onSuccess: () => {
      toast.success("Avatar updated successfully!");
      queryClient.invalidateQueries({ queryKey: ["userInfo", email] });
      navigate("/user");
    },
    onError: () => {
      toast.error("Failed to update avatar.");
    },
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      setSelectedFile(file);
      setPreviewURL(URL.createObjectURL(file));
    }
  };

  const handleUpdate = async () => {
    if (!selectedFile) {
      toast.warning("Please select an image first!");
      return;
    }

    try {
      // 1. Upload file to get URL
      const uploadedFileRes = await uploadFileMutation.mutateAsync(selectedFile);
      const newAvatarUrl = uploadedFileRes.data?.publicUrl;

      if (!newAvatarUrl) {
        throw new Error("Failed to get uploaded avatar URL.");
      }

      // 2. Patch user settings
      const payload = {
        email: email as string,
        userName: userData?.userName || "",
        phone: userData?.phone || "",
        address: userData?.address || "",
        avatar: newAvatarUrl,
      };

      await updateMutation.mutateAsync(payload);

    } catch (error) {
      console.error(error);
      toast.error("An error occurred during upload.");
    }
  };

  const isPending = uploadFileMutation.isPending || updateMutation.isPending;

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-40">
        <Loader2 className="animate-spin w-8 h-8 text-primary" />
      </div>
    );
  }

  return (
    <section className="py-8">
      <Card className="max-w-md w-full mx-auto shadow-sm dark:bg-black/20 text-center">
        <CardHeader>
          <CardTitle>Change Avatar</CardTitle>
          <CardDescription>
            Upload a new profile picture to personalize your account.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col items-center gap-6 pt-4">
          <div className="relative group rounded-full overflow-hidden border-2 border-dashed border-slate-300 w-48 h-48 flex justify-center items-center bg-slate-50 dark:bg-slate-900">
            {previewURL || userData?.avatar ? (
              <img
                src={previewURL || userData?.avatar}
                alt="Avatar"
                className="w-full h-full object-cover"
              />
            ) : (
              <UploadCloud className="w-12 h-12 text-slate-400" />
            )}
            
            <label className="absolute inset-0 bg-black/50 text-white flex justify-center items-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer text-sm font-medium">
              Choose Image
              <input 
                type="file" 
                accept="image/*" 
                className="hidden" 
                onChange={handleFileChange}
                disabled={isPending}
              />
            </label>
          </div>

          <div className="flex w-full gap-3 mt-4">
            <Button variant="outline" className="w-1/2" onClick={() => navigate("/user")} disabled={isPending}>
              Cancel
            </Button>
            <Button className="w-1/2" onClick={handleUpdate} disabled={isPending || !selectedFile}>
              {isPending && <Loader2 className="animate-spin w-4 h-4 mr-2" />}
              Save Avatar
            </Button>
          </div>
        </CardContent>
      </Card>
    </section>
  );
};

export default UpdateAvatar;
