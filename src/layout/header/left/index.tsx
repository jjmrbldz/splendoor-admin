import useTranslate from "@/hooks/useTranslation";
import { Input } from "@mantine/core";
import { useDebouncedCallback } from "@mantine/hooks";
import { Search } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function HeaderLeft({open}:{open: boolean}) {
  const t = useTranslate();
  const navigate = useNavigate();

  const handleKeyUp = useDebouncedCallback((value: string) => {
    navigate(`/board/list?tp_title=${value}&page=1`);
  }, 700);
  
  return (
    <Input 
      ml={open ? "sm" : "3rem"} 
      w={300} 
      radius={"xl"} 
      placeholder={t("Search post")} 
      onKeyUp={(e) => handleKeyUp(e?.currentTarget.value)}
      rightSection={<Search size={16} />} 
    />
  );
}