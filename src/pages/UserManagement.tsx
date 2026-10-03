import { Box, Button, Text } from "@chakra-ui/react";
import { TitleText } from "../components/TitleText";
import { useNavigate } from "react-router-dom";
import supabase from "../utils/supabase";
import { useEffect, useState } from "react";

export const UserManagement = () => {
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);

  // ユーザー一覧を取得するための useEffect フック
  const fetchUsers = async () => {
    const { data, error } = await supabase.from("profiles").select("name");

    if (error) {
      console.log("下記エラーが発生しました:", error);
      return;
    }

    setUsers(data ?? []);
    console.log("取得したユーザー一覧:", data);
  };

  // 認証状態の確認とリダイレクト
  useEffect(() => {
    const checkSession = async () => {
      const {
        data: { session },
        error,
      } = await supabase.auth.getSession();

      if (error) {
        console.error(error.message);
        return;
      }

      console.log("ログイン状態:", session !== null);
      console.log("ユーザーID:", session?.user.id);
    };

    checkSession();
    fetchUsers();
  }, []);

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
      <Button onClick={() => navigate("/")}>戻る</Button>
    </Box>
  );
};
