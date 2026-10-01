import { Box, Button, Field, Input, Text } from "@chakra-ui/react";
import { TitleText } from "../components/TitleText";
import { useForm } from "react-hook-form";
import { useState } from "react";
import supabase from "../utils/supabase";
import { useNavigate } from "react-router-dom";

export const NewPassword = () => {
  type ResetForm = {
    password: string;
    confirmPassword: string;
  };
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ResetForm>({
    defaultValues: {
      password: "",
      confirmPassword: "",
    },
  });
  const navigate = useNavigate();
  const [message, setMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const onSubmit = async ({ password, confirmPassword }: ResetForm) => {
    setMessage("");
    setErrorMessage("");
    try {
      if (password !== confirmPassword) {
        setErrorMessage("パスワードと確認用パスワードが一致しません。");
        return;
      }

      const { error } = await supabase.auth.updateUser({ password });
      if (error) {
        if (error.code === "same_password") {
          setErrorMessage("現在とは異なるパスワードを入力してください。");
          return;
        }
        throw error;
      }
      setMessage("パスワードの再設定が完了しました。");
      reset();
    } catch (error) {
      setErrorMessage(
        "パスワードの再設定に失敗しました。もう一度試してください。",
      );
    }
  };
  return (
    <Box>
      <TitleText>再発行パスワード</TitleText>
      <Box>
        <Text>新しいパスワードを設定してください。</Text>

        <Field.Root invalid={!!errors.password}>
          <Field.Label>新しいパスワードを入力</Field.Label>
          <Input
            type="password"
            {...register("password", {
              required: "パスワードが未入力です",
              minLength: {
                value: 6,
                message: "パスワードは6文字以上で入力してください",
              },
            })}
          />
          <Field.ErrorText>{errors.password?.message}</Field.ErrorText>
        </Field.Root>

        <Field.Root invalid={!!errors.confirmPassword}>
          <Field.Label>新しいパスワードを再入力</Field.Label>
          <Input
            type="password"
            {...register("confirmPassword", {
              required: "確認用パスワードが未入力です",
            })}
          />
          <Field.ErrorText>{errors.confirmPassword?.message}</Field.ErrorText>
        </Field.Root>

        {message && <Text>{message}</Text>}
        {errorMessage && <Text color="red.500">{errorMessage}</Text>}
        <Button onClick={handleSubmit(onSubmit)}>送信</Button>
        <Button onClick={() => navigate("/login")}>ログイン画面へ</Button>
      </Box>
    </Box>
  );
};
