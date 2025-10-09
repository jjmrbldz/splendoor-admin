import { uploadAPI } from "@/api";
import { notifications } from "@mantine/notifications";
import { useEffect, useState } from "react";


const useFileUpload = (uploadCallback?: (data: string) => void, uploadOnChange = false) => {
  const [uploading, setLoading] = useState<boolean>(false);
  const [file, setFile] = useState<File | null>(null);

  const uploadFile = async () => {
    if (!file) return;
    if (uploading) return;
    setLoading(true)
    try {
      const formData = new FormData();
      formData.append("file", file);
      
      const {statusCode, data, message} = await uploadAPI(formData);
      if (statusCode === 200) {
        uploadCallback && uploadCallback(data);
        notifications.show({
          title: 'Success!',
          message: message,
          color: 'green',
          position: 'top-right'
        });

        return data;
      }

    } catch (error: any) {
      console.error(error)
      notifications.show({
        title: 'Failed!',
        message: (error.response && (error.response.data?.message)) || error.message,
        color: 'green',
        position: 'top-right'
      });

    } finally {
      setLoading(false)
    }
  }

  const removeFile = (fn: () => void) => {
    fn()
  }

  useEffect(() => {
    if (uploadOnChange && file) {
      uploadFile()
    }
  }, [file])

  return {
    uploading,
    uploadFile,
    removeFile,
    setFile,
    file
  }
}

export default useFileUpload;