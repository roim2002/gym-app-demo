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
        return;
      }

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
      {/* ここから先、管理者と一般ユーザーでボタンの配置を変える */}
      {isAdmin === true && (
        <BodyBox>
          <PrimaryButton onClick={() => navigate("/penalty")} width="80%">
            解約月計算
          </PrimaryButton>
          <PrimaryButton onClick={() => navigate("/campaign")} width="80%">
            特典一覧
          </PrimaryButton>
          <PrimaryButton
            onClick={() => navigate("/campaign/eddit")}
            width="80%"
          >
            特典編集
          </PrimaryButton>
          <PrimaryButton onClick={() => navigate("/shift")} width="80%">
            シフト
          </PrimaryButton>
          <PrimaryButton onClick={() => navigate("/shift/eddit")} width="80%">
            シフト更新
          </PrimaryButton>
          <PrimaryButton onClick={() => navigate("/notepad")} width="80%">
            メモ帳
          </PrimaryButton>
          <PrimaryButton onClick={() => navigate("/announce")} width="80%">
            周知事項
          </PrimaryButton>
          <PrimaryButton
            onClick={() => navigate("/announce/eddit")}
            width="80%"
          >
            周知事項編集
          </PrimaryButton>
          <PrimaryButton
            onClick={() => navigate("/usermanagement")}
            width="80%"
          >
            ユーザー管理
          </PrimaryButton>
        </BodyBox>
      )}
      {isAdmin === false && (
        <BodyBox>
          <PrimaryButton onClick={() => navigate("/penalty")}>
            解約月計算
          </PrimaryButton>
          <PrimaryButton onClick={() => navigate("/campaign")}>
            特典一覧
          </PrimaryButton>
          <PrimaryButton onClick={() => navigate("/shift")}>
            シフト
          </PrimaryButton>
          <PrimaryButton onClick={() => navigate("/notepad")}>
            メモ帳
          </PrimaryButton>
          <PrimaryButton onClick={() => navigate("/announce")}>
            周知事項
          </PrimaryButton>
        </BodyBox>
      )}
      <Box mt="20px" pb="20px">
        <PrimaryButton onClick={Logout}>ログアウト</PrimaryButton>
      </Box>
    </Box>
  );
};
