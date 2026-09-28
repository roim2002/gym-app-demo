import { Box, Button, Field, Input, Text } from "@chakra-ui/react";
import { useForm } from "react-hook-form";
import supabase from "../utils/supabase";
import { TitleText } from "../components/TitleText";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ErrorMessage } from "../components/ErrorMessage";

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
        <Field.Root>
          <Field.Label>メールアドレスを入力</Field.Label>
          <Input
            type="email"
            {...register("email", { required: "メールアドレスが未入力です" })}
          />
          {errors.email && <ErrorMessage>{errors.email.message}</ErrorMessage>}
          <Field.Label>パスワードを入力</Field.Label>
          <Input
            type="password"
            {...register("password", { required: "パスワードが未入力です" })}
          />
          {errors.password && (
            <ErrorMessage>{errors.password.message}</ErrorMessage>
          )}
          <Button onClick={handleSubmit(onSubmit)}>ログイン</Button>

          {errorMessage && <ErrorMessage>{errorMessage}</ErrorMessage>}
        </Field.Root>
      </Box>
      <Text>パスワードを忘れた方はこちら</Text>
      <Text>新規作成はこちら</Text>
    </Box>
  );
};
