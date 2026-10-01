import { Box, Button, Field, Input, Text } from "@chakra-ui/react";
import { TitleText } from "../components/TitleText";
import { useForm } from "react-hook-form";
import { useState } from "react";
import supabase from "../utils/supabase";

export const PasswordReset = () => {
  type ResetForm = {
    email: string;
  };
  const [message, setMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ResetForm>({});

  const onSubmit = async ({ email }: ResetForm) => {
    setMessage("");
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/newpassword`,
      });

      if (error) {
        throw error;
      }

      setMessage(
        "記入されたメールアドレス宛に確認メールを送信しました。メールが届いたらリンクを開いてください。",
      );
      reset();
    } catch {
      setErrorMessage("通信に失敗しました。もう一度試してください。");
    }
  };

  return (
    <Box>
      <TitleText>パスワードリセット</TitleText>
      <Box>
        <Text>
          パスワードをリセットします。メールアドレスを入力し、送信されたメールよりパスワードのリセットを行ってください。
        </Text>
        <Field.Root invalid={!!errors.email}>
          <Field.Label>メールアドレスを入力</Field.Label>
          <Input
            type="email"
            {...register("email", { required: "メールアドレスが未入力です" })}
          />
          <Field.ErrorText>{errors.email?.message}</Field.ErrorText>
          {message && <Text>{message}</Text>}
          {errorMessage && <Text color="red.500">{errorMessage}</Text>}
          <Button onClick={handleSubmit(onSubmit)}>送信</Button>
        </Field.Root>
      </Box>
    </Box>
  );
};
