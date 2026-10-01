import { Box, Field, Heading, Input } from "@chakra-ui/react";
import { useForm } from "react-hook-form";
import { PrimaryButton } from "../components/PrimaryButton";
import { TitleText } from "../components/TitleText";
import { useState } from "react";
import supabase from "../utils/supabase";

export const Regist = () => {
  type RegistForm = {
    name: string;
    email: string;
    password: string;
  };

  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<RegistForm>({});

  const onSubmit = async ({ name, email, password }: RegistForm) => {
    setMessage("");
    setIsSubmitting(true);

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
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Box>
      <TitleText>新規登録画面</TitleText>
      <Box>
        <Field.Root invalid={!!errors.name}>
          <Field.Label>名前を入力</Field.Label>
          <Input
            type="text"
            {...register("name", { required: "名前が未入力です" })}
          />
          <Field.ErrorText>{errors.name?.message}</Field.ErrorText>
        </Field.Root>

        <Field.Root invalid={!!errors.email}>
          <Field.Label>メールアドレスを入力</Field.Label>
          <Input
            type="text"
            {...register("email", { required: "メールアドレスが未入力です" })}
          />
          <Field.ErrorText>{errors.email?.message}</Field.ErrorText>
        </Field.Root>

        <Field.Root invalid={!!errors.password}>
          <Field.Label>パスワードを入力</Field.Label>
          <Input
            type="password"
            {...register("password", { required: "パスワードが未入力です" })}
          />
          <Field.ErrorText>{errors.password?.message}</Field.ErrorText>
        </Field.Root>
      </Box>
      <PrimaryButton onClick={handleSubmit(onSubmit)}>登録する</PrimaryButton>
      {message && <p role="status">{message}</p>}
    </Box>
  );
};
