import { Box } from "@chakra-ui/react";
import { TitleText } from "../components/TitleText";
import { useEffect } from "react";
import supabase from "../utils/supabase";

export const Home = () => {
  // 管理者orユーザーかの取得
  useEffect(() => {
    const fetchUserInfo = async () => {
      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();
      console.log(user);
    };
    fetchUserInfo();
  }, []);
  return (
    <Box>
      <TitleText>機能一覧</TitleText>
      {/* {isAdmin && <p>hello</p>} */}
    </Box>
  );
};
