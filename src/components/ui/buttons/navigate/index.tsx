import { Button, ButtonProps } from "@mantine/core"
import { ReactNode } from "react";
import { useNavigate } from "react-router-dom";

interface Props extends Omit<ButtonProps, 'onClick'> {
  children: ReactNode;
  path: string;
  isNewTab?: boolean;
}

const NavigateButton = ({children, path, isNewTab, ...props}: Props) => {
  const navigate = useNavigate();

  const handleClick = () => {
    if (isNewTab) {
      window.open(path, "_blank");
      return;
    }
    navigate(path);
  }

  return (
    <>
      <Button {...props} onClick={handleClick}>{children}</Button>
    </>
  )
}

export default NavigateButton;