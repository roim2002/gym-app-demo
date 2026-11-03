import { Box, Button, Field, Input, Text } from "@chakra-ui/react";
import { useForm } from "react-hook-form";
import { PrimaryButton } from "../components/PrimaryButton";
import { TitleText } from "../components/TitleText";
import { useState } from "react";
import supabase from "../utils/supabase";
import { Header } from "../components/Header";
import { BodyBox } from "../components/BodyBox";
import { useNavigate } from "react-router-dom";

export const Regist = () => {
  type RegistForm = {
    name: string;
    email: string;
    password: string;
  };

  const [message, setMessage] = useState("");
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<RegistForm>({
    defaultValues: {
      name: "",
      email: "",
      password: "",
    },
  });

  const onSubmit = async ({ name, email, password }: RegistForm) => {
    setMessage("");

    try {
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: { name },
        },
      });

      if (error) {
        setMessage(error.message);
        return;
      }

      setMessage(
        "登録を受け付けました。確認メールが届いたら、リンクを開いてください。",
      );
      reset();
    } catch {
      setMessage("通信に失敗しました。もう一度試してください。");
    }
  };

  return (
    <Box width="100%" mx="auto" textAlign="center">
      <Header>
        <TitleText>新規登録画面</TitleText>
      </Header>
      <BodyBox>
        <Field.Root invalid={!!errors.name} width="90%">
          <Field.Label color="#757575">名前を入力</Field.Label>
          <Input
            color="#000000"
            type="text"
            {...register("name", { required: "名前が未入力です" })}
          />
          <Field.ErrorText>{errors.name?.message}</Field.ErrorText>
        </Field.Root>

        <Field.Root invalid={!!errors.email} width="90%">
          <Field.Label color="#757575">メールアドレスを入力</Field.Label>
          <Input
            color="#000000"
            type="email"
            {...register("email", { required: "メールアドレスが未入力です" })}
          />
          <Field.ErrorText>{errors.email?.message}</Field.ErrorText>
        </Field.Root>

        <Field.Root invalid={!!errors.password} width="90%">
          <Field.Label color="#757575">パスワードを入力</Field.Label>
          <Input
            color="#000000"
            type="password"
            {...register("password", { required: "パスワードが未入力です" })}
          />
          <Field.ErrorText>{errors.password?.message}</Field.ErrorText>
        </Field.Root>
        {message && <Text color="#000000">{message}</Text>}
      </BodyBox>
      <Box display="flex" marginTop="20px" justifyContent="center" gap="20px">
        <Button width="100px" onClick={() => navigate(-1)}>
          戻る
        </Button>
        <PrimaryButton
          width="100px"
          disabled={isSubmitting}
          onClick={handleSubmit(onSubmit)}
        >
          送信
        </PrimaryButton>
      </Box>
    </Box>
  );
};

// 送信連打を回避するためisSubmittingを使って、送信中はボタンを押せないようにする
