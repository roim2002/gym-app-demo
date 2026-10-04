import { Box, Button, Text } from "@chakra-ui/react";
import { TitleText } from "../components/TitleText";
import { useNavigate } from "react-router-dom";
import supabase from "../utils/supabase";
import { useEffect, useState } from "react";
import { UserDeleteModal } from "../components/UserDeleteModal";

export const UserManagement = () => {
  type usersType = {
    name: string;
  };

  const navigate = useNavigate();
  const [users, setUsers] = useState<usersType[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [selectedName, setSelectedName] = useState("");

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

  const onDeleteUser = async (name: string) => {};

  return (
    <>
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
                {users.length > 0 ? users[0].name : "ユーザー名"}
              </Text>
              <Button
                onClick={() => {
                  setSelectedName(users[0].name);
                  setIsOpen(true);
                }}
              >
                X
              </Button>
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
                {users.length > 1 ? users[1].name : "ユーザー名"}
              </Text>
              <Button
                onClick={() => {
                  setSelectedName(users[1].name);
                  setIsOpen(true);
                }}
              >
                X
              </Button>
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
                {users.length > 2 ? users[2].name : "ユーザー名"}
              </Text>
              <Button
                onClick={() => {
                  setSelectedName(users[2].name);
                  setIsOpen(true);
                }}
              >
                X
              </Button>
            </li>
          </ul>
        </Box>
        <Button onClick={() => navigate("/")}>戻る</Button>
      </Box>
      <UserDeleteModal
        name={selectedName}
        open={isOpen}
        onClose={() => setIsOpen(false)}
      />
    </>
  );
};
