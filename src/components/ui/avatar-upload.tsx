import { MEDIA_URL } from "@/lib/constants";
import { ActionIcon, Avatar, AvatarProps, Box, FileButton, Image, useMantineColorScheme } from "@mantine/core";
import avatarLight from "@/assets/images/avatar-placeholder-light.svg"
import avatarDark from "@/assets/images/avatar-placeholder-dark.svg"
import useFileUpload from "@/hooks/useFileUpload";
import { Plus } from "lucide-react";

interface Props extends Omit<AvatarProps, "src"> {
  attachment?: string; 
  callback?: (data: string) => void;
}

const AvatarUpload = ({attachment, callback, ...props }: Props) => {
  const {colorScheme} = useMantineColorScheme();
  const { uploading, setFile } = useFileUpload(callback, true);

  // const handleUpload = async () => {
  //   await uploadFile();
  // }

  // const handleDelete = () => {
  //   callback && callback("");
  //   setFile(null);
  // }

  return (
    <Box pos={"relative"} maw={"min-content"}>
      <Avatar size={80} src={attachment ? `${MEDIA_URL}${attachment}` : null} {...props}>
        <Image src={colorScheme === "light" ? avatarLight : avatarDark} />
      </Avatar>
      <FileButton onChange={setFile} accept="image/png,image/jpeg,image/jpg">
        {(fileBtnProps) => (
          <ActionIcon 
            size={22} 
            radius={"xl"} 
            loading={uploading} 
            pos={"absolute"}
            bottom={0}
            right={0}
            {...fileBtnProps} 
          >
            <Plus size={18} />
          </ActionIcon>
        )}
      </FileButton>
    </Box>
  )
}

export default AvatarUpload