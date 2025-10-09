import { Container, Title, Text, Button, Center } from "@mantine/core";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from 'lucide-react';

const NotFoundPage = () => {
  const navigate = useNavigate();

  return (
    <Container size="sm" style={{ textAlign: "center", marginTop: "10vh" }}>
      <Title order={1} size={50}  mb="md">
        404
      </Title>
      <Text size="lg" color="dimmed" mb="xl">
        Oops! The page you are looking for does not exist.
      </Text>
      <Center>
        <Button
          leftSection={<ArrowLeft size={16} />}
          onClick={() => navigate("/caregivers")}
        >
          Go back home
        </Button>
      </Center>
    </Container>
  );
};

export default NotFoundPage;
