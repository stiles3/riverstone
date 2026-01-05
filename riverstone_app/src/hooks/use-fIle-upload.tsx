import { useAuth } from "@/AuthContext";
import { useUpdateUserMutation } from "@/redux/auth";
import { handleError } from "@/utils/notify";
import { useState } from "react";
import { toast } from "react-toastify";

const useFileUpload = () => {
  const [updateUser, { isLoading: updateUserLoading }] =
    useUpdateUserMutation();
  const { tokens } = useAuth();

  const [loading, setLoading] = useState(false);

  const uploadAndUpdate = async (
    file: File | null,
    folderName: string,
    callback: () => void
  ): Promise<string | null> => {
    if (!file) {
      return null;
    }
    try {
      setLoading(true);
      const formData = new FormData();
      if (file) {
        formData.append("file", file);
        formData.append("folderName",folderName)
      }

      const uploadResponse = await fetch(
        `${import.meta.env.VITE_API_URL}/api/v1/file-upload/single`,
        {
          method: "POST",
          body: formData,
          headers: { Authorization: `Bearer ${tokens.accessToken}` },
        }
      );

      if (!uploadResponse.ok) {
        toast.error(uploadResponse.statusText||"error uploading file")
        throw new Error(`File upload failed: ${uploadResponse.statusText}`);
      }

      const uploadData = await uploadResponse.json();
      toast.success("File uploaded successfully!");
      const { signedUrl } = uploadData.data;
      callback();
      return signedUrl
    } catch (error: any) {
      handleError(error?.data);
      console.error("Upload and update failed:", error);
      toast.error("Upload and update failed. Please try again.");
      return null
    } finally {
      setLoading(false);
    }
  };

  return { uploadAndUpdate, isLoading: updateUserLoading || loading };
};

export default useFileUpload;
