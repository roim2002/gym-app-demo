import { Box, Field, Input, Link, Text } from "@chakra-ui/react";
import { useForm } from "react-hook-form";
import supabase from "../utils/supabase";
import { TitleText } from "../components/TitleText";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { PrimaryButton } from "../components/PrimaryButton";
import { BodyBox } from "../components/BodyBox";
import { Header } from "../components/Header";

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
    <Box width="100%" mx="auto" textAlign="center">
      <Header>
        <TitleText>ログイン</TitleText>
      </Header>
      <BodyBox>
        <Field.Root invalid={!!errors.email} width="90%">
          <Field.Label color="#757575">メールアドレスを入力</Field.Label>
          <Input
            color="#000000"
            type="email"
            {...register("email", {
              required: "メールアドレスが未入力です",
            })}
          />
          <Field.ErrorText>{errors.email?.message}</Field.ErrorText>
        </Field.Root>

        <Field.Root invalid={!!errors.password} width="90%">
          <Field.Label color="#757575">パスワードを入力</Field.Label>
          <Input
            color="#000000"
            type="password"
            {...register("password", {
              required: "パスワードが未入力です",
            })}
          />
          <Field.ErrorText>{errors.password?.message}</Field.ErrorText>
        </Field.Root>

        <PrimaryButton onClick={handleSubmit(onSubmit)}>ログイン</PrimaryButton>

        {errorMessage && <Text color="red.500">{errorMessage}</Text>}
      </BodyBox>

      <Box display="flex" gap="10px" flexDirection="column" alignItems="center">
        <Link href="/passwordReset" color="#0788B6" marginTop="10px">
          パスワードを忘れた方はこちら
        </Link>
        <Link href="/regist" color="#009447">
          新規作成はこちら
        </Link>
      </Box>
    </Box>
  );
};
