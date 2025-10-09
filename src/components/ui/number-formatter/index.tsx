import { NumberFormatter as MantineNumberFormatter, NumberFormatterProps } from "@mantine/core";

interface Props extends NumberFormatterProps {
  hasNegativeColor?: boolean;
}

const NumberFormatter = (props: Props ) => {
  return (
    <MantineNumberFormatter 
      {...props} 
      style={{
        color: props.hasNegativeColor && (props.value && (Number(props.value) < 0)) ? 'var(--mantine-color-red-6)' : undefined,
        ...props.style
      }} 
    />
  )
}

export default NumberFormatter;