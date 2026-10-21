import { Box, Button, Textarea } from "@chakra-ui/react";
import { TitleText } from "../components/TitleText";
import { useEffect, useState } from "react";
import supabase from "../utils/supabase";
import { useNavigate } from "react-router-dom";

export const Announce = () => {
  const [data, setData] = useState("");
  const navigate = useNavigate();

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
        setData(data.text);
      }
    };

    fetchAnnouncements();
  }, []);

  return (
    <Box>
      <TitleText>周知事項</TitleText>
      <Box>
        <Textarea placeholder="メモを入力" value={data} disabled />
      </Box>

      <Button onClick={() => navigate("/")}>戻る</Button>
    </Box>
  );
};
