import { Box, Button, Field, Input, Text } from "@chakra-ui/react";
import { TitleText } from "../components/TitleText";
import { useForm } from "react-hook-form";
import { useState } from "react";
import supabase from "../utils/supabase";
import { Header } from "../components/Header";
import { BodyBox } from "../components/BodyBox";
import { PrimaryButton } from "../components/PrimaryButton";
import { useNavigate } from "react-router-dom";

export const PasswordReset = () => {
  type ResetForm = {
    email: string;
  };
  const [message, setMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ResetForm>({
    defaultValues: {
      email: "",
    },
  });

  const onSubmit = async ({ email }: ResetForm) => {
    setMessage("");
    setErrorMessage("");
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/newpassword`,
      });

      if (error) {
        throw error;
      }

      setMessage(
        "入力されたメールアドレスが登録されている場合、再設定メールを送信します。メールをご確認ください。",
      );
      reset();
    } catch (error) {
      setErrorMessage("通信に失敗しました。もう一度試してください。");
    }
  };

  return (
    <Box width="100%" mx="auto" textAlign="center">
      <Header>
        <TitleText>パスワードリセット</TitleText>
      </Header>
      <BodyBox>
        <Text color="#000000" fontSize="20px" width="90%">
          パスワードをリセットします。メールアドレスを入力し、送信されたメールよりパスワードのリセットを行ってください。
        </Text>
        <Field.Root invalid={!!errors.email} width="90%">
          <Field.Label color="#757575">メールアドレスを入力</Field.Label>
          <Input
            color="#000000"
            type="email"
            {...register("email", { required: "メールアドレスが未入力です" })}
          />
          <Field.ErrorText>{errors.email?.message}</Field.ErrorText>
          {message && <Text color="#000000">{message}</Text>}
          {errorMessage && <Text color="red.500">{errorMessage}</Text>}
        </Field.Root>
      </BodyBox>
      <Box display="flex" marginTop="20px" justifyContent="center" gap="20px">
        <Button width="100px" onClick={() => navigate(-1)}>
          戻る
        </Button>
        <PrimaryButton width="100px" onClick={handleSubmit(onSubmit)}>
          送信
        </PrimaryButton>
      </Box>
    </Box>
  );
};
