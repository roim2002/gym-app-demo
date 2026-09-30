import { Box, Button, Field, Input, Text } from "@chakra-ui/react";
import { useForm } from "react-hook-form";
import supabase from "../utils/supabase";
import { TitleText } from "../components/TitleText";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

type LoginForm = {
  email: string;
  password: string;
};

export const Login = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginForm>({});
  const navigate = useNavigate();
  const [errorMessage, setErrorMessage] = useState("");

  const onSubmit = async ({ email, password }: LoginForm) => {
    setErrorMessage("");

    try {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) throw new Error("ログインに失敗しました");
      navigate("/");
    } catch (error) {
      if (error instanceof Error) {
        setErrorMessage("ログインに失敗しました");
      }
    }
  };

  return (
    <Box>
      <TitleText>ログイン</TitleText>
      <Box>
        <Field.Root invalid={!!errors.email}>
          <Field.Label>メールアドレスを入力</Field.Label>
          <Input
            type="email"
            {...register("email", {
              required: "メールアドレスが未入力です",
            })}
          />
          <Field.ErrorText>{errors.email?.message}</Field.ErrorText>
        </Field.Root>

        <Field.Root invalid={!!errors.password}>
          <Field.Label>パスワードを入力</Field.Label>
          <Input
            type="password"
            {...register("password", {
              required: "パスワードが未入力です",
            })}
          />
          <Field.ErrorText>{errors.password?.message}</Field.ErrorText>
        </Field.Root>

        <Button onClick={handleSubmit(onSubmit)}>ログイン</Button>

        {errorMessage && <Text color="red.500">{errorMessage}</Text>}
      </Box>
      <Text>パスワードを忘れた方はこちら</Text>
      <Text>新規作成はこちら</Text>
    </Box>
  );
};
