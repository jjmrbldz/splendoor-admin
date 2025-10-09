import { ComboboxData, Select } from "@mantine/core";
import { useRichTextEditorContext } from "@mantine/tiptap";

const FontFamilyControl = ({ families }: { families: ComboboxData }) => {
  const { editor } = useRichTextEditorContext();

  return (
    <Select
      size="xs"
      data={families}
      onChange={(e) => editor?.chain().focus().setFontFamily(e || "14px").run()}
      defaultValue=""
      w={180}
      styles={{
        input: {
          borderTopRightRadius: 0,
          borderBottomRightRadius: 0,
        }
      }}
    />
  );
}

export default FontFamilyControl;