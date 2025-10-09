import useTranslate from "@/hooks/useTranslation";
import { Group, Image, Stack, Text } from "@mantine/core"
import { Dropzone, IMAGE_MIME_TYPE } from '@mantine/dropzone';
import { FileWarning, ImageUp, Upload } from "lucide-react";
import { useEffect, useState } from "react";

interface FileDropzoneProps {
  value: File | null;
  onChange: (file: File | null) => void;
  error?: string;
}

const FileDrop = ({ value, onChange, error,}: FileDropzoneProps) => {
  const t = useTranslate();
  const [preview, setPreview] = useState<string | null>(null);

  useEffect(() => {
    if (value) {
      const objectUrl = URL.createObjectURL(value);
      setPreview(objectUrl);

      return () => URL.revokeObjectURL(objectUrl);
    } else {
      setPreview(null);
    }
  }, [value]);

  return (
    <Stack gap={'xs'}>
        <Dropzone
          accept={IMAGE_MIME_TYPE}
          onDrop={(files) => onChange(files[0])}
          onReject={() => onChange(null)}
          maxFiles={1}
          multiple={false}
          maxSize={5 * 1024 * 1024}
          
        >
          <Group justify="center" gap="xs" style={{ pointerEvents: 'none' }}>
            <Dropzone.Accept>
              <Upload size={30} color="var(--mantine-color-blue-6)" />
            </Dropzone.Accept>
            <Dropzone.Reject>
              <FileWarning size={30} color="var(--mantine-color-red-6)" />
            </Dropzone.Reject>
            <Dropzone.Idle>
              <ImageUp size={30} color="var(--mantine-color-dimmed)" />
            </Dropzone.Idle>

            <div>
              <Text c={'dimmed'} size="sm" inline>
                {t('Drop an image here or click to select')}
              </Text>
            </div>
          </Group>
        </Dropzone>
        {error && (
          <Text c="red" size="xs">
            {error}
          </Text>
        )}
      {preview && (
        <Image
          src={preview}
          alt="Preview"
          width={150}
          height={150}
          fit="cover"
          radius="md"
          mt="sm"
        />
      )}
    </Stack>
  )
}

export default FileDrop;