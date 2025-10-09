import { Avatar, Image, useMantineColorScheme } from "@mantine/core"
import avatarLight from "@/assets/images/avatar-placeholder-light.svg"
import avatarDark from "@/assets/images/avatar-placeholder-dark.svg"
import { MEDIA_URL } from "@/lib/constants";

const UserAvatar = ({avatar}:{avatar: string}) => {
  const {colorScheme} = useMantineColorScheme();
  return (
    <Avatar src={`${MEDIA_URL}${avatar}`} size={34} radius={"xl"}>
      <Image src={colorScheme === "light" ? avatarLight : avatarDark} />
    </Avatar>
  )
}

export default UserAvatar