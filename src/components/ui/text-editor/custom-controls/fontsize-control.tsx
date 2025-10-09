import { Select } from "@mantine/core";
import { useRichTextEditorContext } from "@mantine/tiptap";

const FontSizeControl = ({ sizes }: { sizes: string[] }) => {
  const { editor } = useRichTextEditorContext();

  return (
    <Select
      size="xs"
      data={sizes}
      onChange={(e) => editor?.chain().focus().setFontSize(e || "14px").run()}
      defaultValue=""
      w={60}
      styles={{
        input: {
          borderTopLeftRadius: 0,
          borderBottomLeftRadius: 0,
        }
      }}
    />
  );
}

export default FontSizeControl;