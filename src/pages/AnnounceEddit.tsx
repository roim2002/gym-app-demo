import { Box, Button, Textarea, Text } from "@chakra-ui/react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { TitleText } from "../components/TitleText";
import supabase from "../utils/supabase";
import { PrimaryButton } from "../components/PrimaryButton";
import { Header } from "../components/Header";
import { BodyBox } from "../components/BodyBox";

export const AnnounceEddit = () => {
  const navigate = useNavigate();
  const [input, setInput] = useState<string>("");
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  // 認証状態の確認と現在保存中のデータの取得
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
      // 管理者と確認できた場合のみ実行
      await fetchAnnouncements();
      setIsLoading(false);
    };

    const fetchAnnouncements = async () => {
      // 現在保存中のデータを取得
      const { data, error } = await supabase
        .from("announcements")
        .select("text")
        .eq("id", 1)
        .maybeSingle();

      if (error) {
        setMessage("通信に失敗しました");
        return;
      }
      if (data) {
        setInput(data.text);
      }
    };
    checkAdmin();
  }, [navigate]);

  const onSubmit = async () => {
    // データを更新から
    const { count, error } = await supabase
      .from("announcements")
      .update({ text: input }, { count: "exact" })
      .eq("id", 1);

    if (error) {
      setMessage("更新に失敗しました。(Update failed.)");
      return;
    }

    // 1件以上更新できない=>管理者じゃない場合
    if (count !== 1) {
      setMessage("更新に失敗しました。(User isn't admin user.)");
      return;
    }

    setMessage("正常に登録されました。");
  };
  if (isLoading) {
    return <Text>読み込み中...</Text>;
  }

  return (
    <Box width="100%" mx="auto" textAlign="center">
      <Header>
        <TitleText>周知事項編集</TitleText>
      </Header>
      <BodyBox>
        <Textarea
          width="90%"
          color="#000000"
          placeholder="メモを入力"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          height="50vh"
          borderColor="gray.500"
          backgroundColor="white"
        />
      </BodyBox>
      {message && (
        <Text color="green.500" mt="10px">
          {message}
        </Text>
      )}
      <Box display="flex" marginTop="20px" justifyContent="center" gap="20px">
        <Button width="100px" onClick={() => navigate(-1)}>
          戻る
        </Button>
        <PrimaryButton width="100px" onClick={onSubmit}>
          送信
        </PrimaryButton>
      </Box>
    </Box>
  );
};
