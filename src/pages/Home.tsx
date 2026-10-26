import { Box } from "@chakra-ui/react";
import { TitleText } from "../components/TitleText";
import { useEffect, useState } from "react";
import supabase from "../utils/supabase";
import { PrimaryButton } from "../components/PrimaryButton";
import { useNavigate } from "react-router-dom";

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
    <Box width="100%" maxW="1000px" mx="auto" px="16px" textAlign="center">
      <Box minH="10vh" pt="30px" boxSizing="border-box">
        <TitleText>機能一覧</TitleText>
      </Box>
      {/* ここから先、管理者と一般ユーザーでボタンの配置を変える */}
      {isAdmin === true && (
        <Box
          className="admin"
          bgColor="white"
          display="flex"
          flexDirection="column"
          alignItems="center"
          gap="30px"
          paddingTop="30px"
          paddingBottom="30px"
        >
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
          <PrimaryButton onClick={() => navigate("/shift/upload")} width="80%">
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
        </Box>
      )}
      {isAdmin === false && (
        <Box className="general">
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
        </Box>
      )}
      <Box mt="20px">
        <PrimaryButton onClick={() => navigate("/logout")}>
          ログアウト
        </PrimaryButton>
      </Box>
    </Box>
  );
};
