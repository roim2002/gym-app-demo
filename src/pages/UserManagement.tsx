import { Box, Button, Text } from "@chakra-ui/react";
import { TitleText } from "../components/TitleText";
import { useNavigate } from "react-router-dom";
import supabase from "../utils/supabase";
import { useEffect, useState } from "react";
import { UserDeleteModal } from "../components/UserDeleteModal";
import { Header } from "../components/Header";
import { BodyBox } from "../components/BodyBox";
import { PrimaryButton } from "../components/PrimaryButton";

export const UserManagement = () => {
  type usersType = {
    name: string;
    id: string;
  };

  const navigate = useNavigate();
  const [users, setUsers] = useState<usersType[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  // const [selectedUser, setSelectedUser] = useState([]);
  // 1人分のユーザーを取得したいため、<usersType or null>としている。
  const [selectedUser, setSelectedUser] = useState<usersType | null>(null);
  // 削除実行後のメッセージ
  const [message, setMessage] = useState("");

  // 認証状態の確認とリダイレクト
  useEffect(() => {
    const checkAdmin = async () => {
      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();

      console.log(user);

      // 一般ユーザーを弾く
      if (userError || !user) {
        navigate("/", { replace: true });
        return;
      }

      // ログインユーザーが管理者かをチェックするため
      const { data, error } = await supabase
        .from("profiles")
        .select("is_admin")
        .eq("id", user.id)
        .single();

      // 非管理者を弾く
      if (error || !data?.is_admin) {
        navigate("/", { replace: true });
        return;
      }
      // 管理者なら画面を表示
      await fetchUsers();
      setIsLoading(false);
    };
    // ユーザー一覧を取得するための useEffect フック
    const fetchUsers = async () => {
      const { data, error } = await supabase.from("profiles").select("id,name");

      if (error) {
        console.log("下記エラーが発生しました:", error);
        return;
      }

      setUsers(data ?? []);
      console.log("取得したユーザー一覧:", data);
    };
    checkAdmin();
  }, [navigate, message]);

  // 削除処理
  const onDeleteUser = async () => {
    if (!selectedUser) return;

    // Authentication Usersから削除
    // invokeを使い削除対象のユーザーIDをindex.tsに運ぶ
    const { error: authenticationUsersError } = await supabase.functions.invoke(
      "delete-user",
      {
        body: { userId: selectedUser.id },
      },
    );
    if (authenticationUsersError) {
      setMessage("削除に失敗しました");
      setIsOpen(false);
      return;
    }

    // profilesテーブルからも削除
    const { count, error: deleteError } = await supabase
      .from("profiles")
      .delete({ count: "exact" })
      .eq("id", selectedUser.id);

    if (deleteError || count !== 1) {
      setMessage("削除に失敗しました");
      console.log(deleteError);
      return;
    }

    setIsOpen(false);
    setSelectedUser(null);
    setMessage("削除に成功しました");
  };

  if (isLoading) {
    return <Text>読み込み中...</Text>;
  }

  return (
    <>
      <Box width="100%" mx="auto" textAlign="center">
        <Header>
          <TitleText>ユーザー管理</TitleText>
        </Header>
        <BodyBox>
          <ul style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            {users.map((user) => (
              <li
                key={user.id}
                style={{ display: "flex", alignItems: "center", gap: "8px" }}
              >
                <Text
                  color="#000000"
                  width="200px"
                  borderWidth="1px"
                  borderColor="#757575"
                  textAlign="center"
                  lineHeight="40px"
                >
                  {user.name}
                </Text>
                <Button
                  onClick={() => {
                    setSelectedUser(user);
                    setIsOpen(true);
                  }}
                >
                  X
                </Button>
              </li>
            ))}
          </ul>
          <Text color="black">{message}</Text>
        </BodyBox>
        <Box marginTop="20px">
          <PrimaryButton onClick={() => navigate(-1)}>戻る</PrimaryButton>
        </Box>
      </Box>
      {/* <UserDeleteModal
        name={selectedUser?.name}
        open={isOpen}
        onClose={() => setIsOpen(false)}
        onClick={() => onDeleteUser(selectedUser)}
      /> */}
      {/* name部分に注目。name ?? ""と書くのは左側がnull、もしくはundefinedなら右側の値を使うという意味 */}
      <UserDeleteModal
        name={selectedUser?.name ?? ""}
        open={isOpen}
        onClose={() => setIsOpen(false)}
        onClick={onDeleteUser}
      />
    </>
  );
};
