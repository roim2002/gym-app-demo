import { Box, Button, Textarea, Text } from "@chakra-ui/react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { TitleText } from "../components/TitleText";
import supabase from "../utils/supabase";
import { PrimaryButton } from "../components/PrimaryButton";

export const AnnounceEddit = () => {
  const navigate = useNavigate();
  const [input, setInput] = useState<string>("");
  const [isSuccess, setIsSuccess] = useState(false);

  // 現在保存中のデータを取得
  useEffect(() => {
    const fetchAnnouncements = async () => {
      // 現在保存中のデータを取得
      const { data, error } = await supabase
        .from("announcements")
        .select("text")
        .eq("id", 1)
        .maybeSingle();

      if (error) {
        console.error("データの取得に失敗しました", error);
        return;
      }
      if (data) {
        setInput(data.text);
      }
    };

    fetchAnnouncements();
  }, []);

  const onSubmit = async () => {
    // データを更新から
    const { error } = await supabase
      .from("announcements")
      .update({ text: input })
      .eq("id", 1);

    if (error) {
      console.error("データの取得に失敗しました", error);
      return;
    }
    setIsSuccess(true);
  };
  return (
    <Box width="500px" textAlign="center" margin="0 auto">
      <TitleText>周知事項編集</TitleText>
      <Box>
        <Textarea
          placeholder="メモを入力"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          height="500px"
          borderColor="gray.500"
        />
      </Box>
      {isSuccess && (
        <Text style={{ color: "green.500" }}>正常に登録されました</Text>
      )}
      <PrimaryButton onClick={() => onSubmit()}>登録</PrimaryButton>
      <PrimaryButton onClick={() => navigate("/")}>戻る</PrimaryButton>
    </Box>
  );
};
