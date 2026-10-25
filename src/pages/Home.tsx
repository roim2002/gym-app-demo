import { Box } from "@chakra-ui/react";
import { TitleText } from "../components/TitleText";
import { useEffect, useState } from "react";
import supabase from "../utils/supabase";

export const Home = () => {
  const [isAdmin, setIsAdmin] = useState<boolean | null>(null);
  // 管理者orユーザーかの取得
  useEffect(() => {
    const fetchUserInfo = async () => {
      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();

      // ここを経由することで、userがnullである可能性を排除
      if (userError || !user) {
        console.error("ユーザー取得失敗", userError);
        return;
      }

      const { data: userIsAdmin, error: userIsAdminError } = await supabase
        .from("profiles")
        .select("is_admin")
        .eq("id", user.id)
        .single();
      if (userIsAdminError) {
        console.error("管理者情報の取得失敗", userIsAdminError);
        return;
      }
      if (!userIsAdmin) {
        setIsAdmin(false);
        return;
      }
      setIsAdmin(userIsAdmin.is_admin);
    };

    fetchUserInfo();
  }, []);
  return (
    <Box width="500px" textAlign="center" margin="0 auto">
      <TitleText>機能一覧</TitleText>
      {/* ここから先、管理者と一般ユーザーでボタンの配置を変える */}
      {isAdmin === true && <p>Hello,管理者</p>}
      {isAdmin === false && <p>Hello,一般ユーザー</p>}
    </Box>
  );
};
