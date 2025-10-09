import { Button, TextInput } from "@mantine/core";
import { useForm } from "@mantine/form";
import { notifications } from "@mantine/notifications";
import useTranslate from "../../../hooks/useTranslation";
import { useUserStore } from "../../../store/user";
import { useNavigate } from "react-router-dom";
import { loginAPI } from "@/api";

interface FormData {
  username: string;
  password: string;
}

export default function LoginForm() {
  const t = useTranslate();
  const {setUserInfo} = useUserStore();
  const navigate = useNavigate()
  const form = useForm<FormData>({
    initialValues: {
      username: "",
      password: ""
    },
    validate: {
      username: (value) => (!value ? "Username is required" : null),
      password: (value) => (!value ? "Password is required" : null),
    }
  });
  
  const handleSubmit = async (values: FormData) => {
    console.log(values)
    if (form.submitting) return;
    try {
      const res = await loginAPI(values);
      console.log('Login res', res);
      const {statusCode, message, data}  = res.data;
      if (statusCode === 200) {
        notifications.show({
          title: 'Login success!',
          message: 'Redirecting you now.',
          color: 'green',
          position: 'top-right'
        });
        setUserInfo(data)
        navigate('/caregivers')
      } else {
        notifications.show({
          title: 'Login failed!',
          message: message,
          color: 'red',
          position: 'top-right'
        });
      }
    } catch (error: any) {
      console.log(error);
      notifications.show({
        title: 'Login failed!',
        message: (error.response && (error.response.data?.message)) || error.message,
        color: 'red',
        position: 'top-right'
      });
    }
  }

  return (
    <form onSubmit={form.onSubmit((values) => handleSubmit(values))}>
      <TextInput
        mb={'1rem'}
        type="text"
        label={t("Username")}
        placeholder="Enter username"
        key={form.key('username')}
        {...form.getInputProps('username')}
      />
      <TextInput 
        mb={'2rem'}
        type="password"
        label={t("Password")}
        placeholder="Enter password"
        key={form.key('password')}
        {...form.getInputProps('password')}
      />
      <Button type="submit" loading={form.submitting} fullWidth>{t("Login")}</Button>
    </form>
  )
}