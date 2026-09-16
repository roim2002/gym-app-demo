import { Box, Button, Field, Input, Text } from "@chakra-ui/react";

export const Login = () => {
  return (
    <Box>
      <Box>
        <Field.Root>
          <Field.Label>メールアドレスを入力</Field.Label>
          <Input />
          <Field.Label>パスワードを入力</Field.Label>
          <Input />
          <Button>ログイン</Button>
        </Field.Root>
      </Box>
      <Text>パスワードを忘れた方はこちら</Text>
      <Text>新規作成はこちら</Text>
    </Box>
  );
};
