import { Box, Button, Text } from "@chakra-ui/react";
import { TitleText } from "../components/TitleText";

export const UserManagement = () => {
  return (
    <Box>
      <TitleText>ユーザー管理</TitleText>
      <Box>
        <ul>
          <li style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <Text
              w="200px"
              h="40px"
              borderWidth="1px"
              borderColor="gray.400"
              textAlign="center"
              lineHeight="40px"
            >
              山田太郎
            </Text>
            <Button>X</Button>
          </li>
          <li style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <Text
              w="200px"
              h="40px"
              borderWidth="1px"
              borderColor="gray.400"
              textAlign="center"
              lineHeight="40px"
            >
              佐藤花子
            </Text>
            <Button>X</Button>
          </li>
          <li style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <Text
              w="200px"
              h="40px"
              borderWidth="1px"
              borderColor="gray.400"
              textAlign="center"
              lineHeight="40px"
            >
              田中一郎
            </Text>
            <Button>X</Button>
          </li>
        </ul>
      </Box>
      <Button>戻る</Button>
      <Button>確定</Button>
    </Box>
  );
};
