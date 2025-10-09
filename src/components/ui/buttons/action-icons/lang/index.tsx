import { ActionIcon, Button, Popover, Stack } from "@mantine/core";
import { useClickOutside, useDisclosure } from "@mantine/hooks";
import { Languages } from "lucide-react";
import { Language, useTranslationStore } from "../../../../../store/lang";
import useTranslate from "../../../../../hooks/useTranslation";

export default function LangButton() {
  const t = useTranslate()
  const [opened, { close, open }] = useDisclosure(false);
  const ref = useClickOutside(() => close());
  const {language, setLanguage} = useTranslationStore();

  const handleLangChange = (val: Language) => {
    setLanguage(val);
    close();
  }

  return (
    <Popover withArrow opened={opened}>
      <Popover.Target>
        <ActionIcon
          size={32}
          variant="light"
          onClick={open}
        >
        <Languages size={16} />
      </ActionIcon>
      </Popover.Target>
      <Popover.Dropdown px={'xs'} ref={ref}>
        <Stack>
          <Button variant={language === 'en' ? 'light' :"transparent"} size="compact-sm" onClick={() => handleLangChange('en')}>{t("English")}</Button>
          <Button variant={language === 'kr' ? 'light' :"transparent"} size="compact-sm" onClick={() => handleLangChange('kr')}>{t("Korean")}</Button>
        </Stack>
      </Popover.Dropdown>
    </Popover>
  )
}