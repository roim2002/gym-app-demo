import { Box, Button, Field, Input, Text } from "@chakra-ui/react";
import { TitleText } from "../components/TitleText";
import { useForm } from "react-hook-form";
import { useState } from "react";
import supabase from "../utils/supabase";
import { useNavigate } from "react-router-dom";
import { Header } from "../components/Header";
import { BodyBox } from "../components/BodyBox";
import { PrimaryButton } from "../components/PrimaryButton";

export const NewPassword = () => {
  type ResetForm = {
    password: string;
    confirmPassword: string;
  };
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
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
    <Box width="100%" mx="auto" textAlign="center">
      <Header>
        <TitleText>再発行パスワード</TitleText>
      </Header>
      <BodyBox>
        <Text color="#000000" width="100%" whiteSpace="nowrap">
          新しいパスワードを設定してください。
        </Text>

        <Field.Root invalid={!!errors.password} width="90%">
          <Field.Label color="#757575">新しいパスワードを入力</Field.Label>
          <Input
            color="#000000"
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

        <Field.Root invalid={!!errors.confirmPassword} width="90%">
          <Field.Label color="#757575">新しいパスワードを再入力</Field.Label>
          <Input
            color="#000000"
            type="password"
            {...register("confirmPassword", {
              required: "確認用パスワードが未入力です",
            })}
          />
          <Field.ErrorText>{errors.confirmPassword?.message}</Field.ErrorText>
        </Field.Root>

        {message && <Text color="#000000">{message}</Text>}
        {errorMessage && (
          <Text color="red.500" width="100%" whiteSpace="nowrap">
            {errorMessage}
          </Text>
        )}

        <Box display="flex" marginTop="20px" justifyContent="center" gap="20px">
          <Button width="125px" onClick={() => navigate("/login")}>
            ログイン画面へ
          </Button>
          <PrimaryButton
            width="125px"
            disabled={isSubmitting}
            onClick={handleSubmit(onSubmit)}
          >
            送信
          </PrimaryButton>
        </Box>
      </BodyBox>
    </Box>
  );
};
