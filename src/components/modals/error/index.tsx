import { Modal, Text, Button, Stack, Code } from '@mantine/core';
import { useRouteError } from 'react-router-dom';
import { useState, useEffect } from 'react';

export default function ErrorModal() {
  const error = useRouteError();
  const [opened, setOpened] = useState(false);

  // Deconstruct error object with default values
  const { 
    name = 'UnknownError', 
    message = 'An unknown error occurred', 
    stack = 'No stack trace available' 
  } = error instanceof Error ? error : {};

  // Show modal only when there's an error
  useEffect(() => {
    if (error) {
      setOpened(true);
    }
  }, [error]);

  const handleCloseError = () => {
    setOpened(false); // Close the modal
  };

  return (
    <Modal opened={opened} onClose={handleCloseError} title="⚠️ Something went wrong!" size="lg">
      <Stack gap="xs">
        <Text c="red">Error: {name} - {message}</Text>
        <Code block>
          {stack}
        </Code>
        <Button onClick={handleCloseError} color="blue">
          Close
        </Button>
      </Stack>
    </Modal>
  );
};
