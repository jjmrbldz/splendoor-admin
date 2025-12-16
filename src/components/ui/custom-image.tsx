import { Image } from "@mantine/core";
import { useFullscreen } from "@mantine/hooks";


const CustomImage = ({file}: {file: string}) => {
  const { ref, toggle } = useFullscreen();

  return (
    <Image
      ref={ref}
      src={`${import.meta.env.VITE_API_URL}${file}`}
      alt="Preview"
      fit="contain"
      height={80}
      radius="md"
      style={{ cursor: 'pointer', maxWidth: 80 }}
      onClick={(e) => {
        e.stopPropagation();
        toggle();
      }}
    />
  );
}

export default CustomImage;