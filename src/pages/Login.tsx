import { Box, Button, Field, Input, Text } from "@chakra-ui/react";
import { useForm } from "react-hook-form";
import supabase from "../utils/supabase";
import { TitleText } from "../components/TitleText";

type LoginForm = {
  email: string;
  password: string;
};

export const Login = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<LoginForm>({});

  const onSubmit = () => {};

  // async function signInWithEmail() {
  //   const { data, error } = await supabase.auth.signInWithPassword({
  //     email: "valid.email@supabase.io",
  //     password: "example-password",
  //   });
  // }

  return (
    <Box>
      <TitleText>ログイン</TitleText>
      <Box>
        <Field.Root>
          <Field.Label>メールアドレスを入力</Field.Label>
          <Input
            {...register("email", { required: "メールアドレスが未入力です" })}
          />
          <Field.Label>パスワードを入力</Field.Label>
          <Input
            {...register("password", { required: "パスワードが未入力です" })}
          />
          <Button onClick={onSubmit}>ログイン</Button>
        </Field.Root>
      </Box>
      <Text>パスワードを忘れた方はこちら</Text>
      <Text>新規作成はこちら</Text>
    </Box>
  );
};
