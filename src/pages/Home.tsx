import { Box } from "@chakra-ui/react";
import { TitleText } from "../components/TitleText";
import { useEffect, useState } from "react";
import supabase from "../utils/supabase";
import { PrimaryButton } from "../components/PrimaryButton";
import { useNavigate } from "react-router-dom";
import { Logout } from "../components/Logout";
import { Header } from "../components/Header";
import { BodyBox } from "../components/BodyBox";

export const Home = () => {
  const navigate = useNavigate();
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
        navigate("/login", { replace: true });
        return;
      }

      // supabaseのprofilesテーブルから、ログイン中のユーザーが管理者かどうかを取得
      const { data: userIsAdmin, error: userIsAdminError } = await supabase
        .from("profiles")
        .select("is_admin")
        .eq("id", user.id)
        .single();
      if (userIsAdminError) {
        return;
      }
      setIsAdmin(userIsAdmin.is_admin);
    };

    fetchUserInfo();
  }, []);
  return (
    <Box width="100%" mx="auto" textAlign="center">
      <Header>
        <TitleText>機能一覧</TitleText>
      </Header>
      {isAdmin === true && (
        <BodyBox>
          <PrimaryButton onClick={() => navigate("/penalty")}>
            解約月計算
          </PrimaryButton>
          <PrimaryButton onClick={() => navigate("/campaign")}>
            特典閲覧
          </PrimaryButton>
          <PrimaryButton onClick={() => navigate("/campaign/eddit")}>
            特典編集
          </PrimaryButton>
          <PrimaryButton onClick={() => navigate("/shift")}>
            シフト閲覧
          </PrimaryButton>
          <PrimaryButton onClick={() => navigate("/shift/eddit")}>
            シフト編集
          </PrimaryButton>
          <PrimaryButton onClick={() => navigate("/notepad")}>
            メモ帳
          </PrimaryButton>
          <PrimaryButton onClick={() => navigate("/announce")}>
            共有事項閲覧
          </PrimaryButton>
          <PrimaryButton onClick={() => navigate("/announce/eddit")}>
            共有事項編集
          </PrimaryButton>
          <PrimaryButton onClick={() => navigate("/usermanagement")}>
            ユーザー管理
          </PrimaryButton>
          <PrimaryButton onClick={() => navigate("/newpassword")}>
            パスワード変更
          </PrimaryButton>
        </BodyBox>
      )}
      {isAdmin === false && (
        <BodyBox>
          <PrimaryButton onClick={() => navigate("/penalty")}>
            解約月計算
          </PrimaryButton>
          <PrimaryButton onClick={() => navigate("/campaign")}>
            特典閲覧
          </PrimaryButton>
          <PrimaryButton onClick={() => navigate("/shift")}>
            シフト閲覧
          </PrimaryButton>
          <PrimaryButton onClick={() => navigate("/notepad")}>
            メモ帳
          </PrimaryButton>
          <PrimaryButton onClick={() => navigate("/announce")}>
            共有事項閲覧
          </PrimaryButton>
          <PrimaryButton onClick={() => navigate("/newpassword")}>
            パスワード変更
          </PrimaryButton>
        </BodyBox>
      )}
      <Box mt="20px" pb="20px">
        <PrimaryButton onClick={Logout}>ログアウト</PrimaryButton>
      </Box>
    </Box>
  );
};
