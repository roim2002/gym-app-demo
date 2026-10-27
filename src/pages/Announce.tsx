import { Box, Textarea } from "@chakra-ui/react";
import { TitleText } from "../components/TitleText";
import { useEffect, useState } from "react";
import supabase from "../utils/supabase";
import { useNavigate } from "react-router-dom";
import { PrimaryButton } from "../components/PrimaryButton";
import { Header } from "../components/Header";
import { BodyBox } from "../components/BodyBox";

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
    <Box width="100%" mx="auto" textAlign="center">
      <Header>
        <TitleText>周知事項</TitleText>
      </Header>
      <BodyBox>
        <Textarea
          color="#000000"
          width="90%"
          placeholder="メモを入力"
          value={data}
          disabled
          height="50vh"
          borderColor="gray.500"
        />
      </BodyBox>

      <Box marginTop="20px">
        <PrimaryButton onClick={() => navigate(-1)}>戻る</PrimaryButton>
      </Box>
    </Box>
  );
};
