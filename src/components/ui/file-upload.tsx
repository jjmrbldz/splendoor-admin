import useFileUpload from "@/hooks/useFileUpload";
import { MEDIA_URL } from "@/lib/constants";
import { extractAndTruncateFilename } from "@/lib/utils";
import { Anchor, Box, Button, FileInput, FileInputProps, Group } from "@mantine/core"

interface Props extends FileInputProps {
  attachment?: string; 
  callback: (data: string) => void;
}

const FileUpload = ({attachment, callback, ...props }: Props) => {
  const { uploading, uploadFile, setFile, file } = useFileUpload(callback);

  const handleUpload = async () => {
    await uploadFile();
  }

  const handleDelete = () => {
    callback("");
    setFile(null);
  }

  return (
    <Box>
      <Group gap={"xs"} align="end" flex={1}>
        <FileInput
          placeholder="Select file"
          value={file} 
          onChange={setFile}
          flex={1}
          {...props}
        />
        <Button maw={200} fullWidth color={attachment ? "red" : undefined} disabled={!file} loading={uploading} onClick={() => attachment ? handleDelete() : handleUpload()}>{attachment ? "Remove" :"Upload File"}</Button>
      </Group>
      {attachment && (
        <Anchor href={`${MEDIA_URL}${attachment}`} target="_blank">{extractAndTruncateFilename(attachment)}</Anchor>
      )}
    </Box>
  )
}

export default FileUpload;