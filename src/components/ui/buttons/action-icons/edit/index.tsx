import { ActionIcon, ActionIconProps } from "@mantine/core"
import { Pencil } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface Props extends Omit<ActionIconProps, 'onClick'> {
  isModal?: boolean;
  path?: string;
}

const EditRowButton = ({children, path, ...props}: Props) => {
  const navigate = useNavigate();

  const handleClick = () => {
    if (path) navigate(path);

  }

  return (
    <ActionIcon size={"lg"} variant="subtle" radius="xl" color="gray" children={<Pencil size={18} />} {...props} onClick={handleClick} />
  )
}

export default EditRowButton;