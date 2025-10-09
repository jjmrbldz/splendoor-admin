import { Button, ButtonProps } from "@mantine/core"
import { ReactNode } from "react";
import { useNavigate } from "react-router-dom";

interface Props extends Omit<ButtonProps, 'onClick'> {
  children: ReactNode;
  isModal?: boolean;
  path?: string;
}

const CreateButton = ({children, path, ...props}: Props) => {
  const navigate = useNavigate();

  const handleClick = () => {
    if (path) navigate(path);
  }

  return (
    <>
      <Button {...props} onClick={handleClick}>{children}</Button>
    </>
  )
}

export default CreateButton;