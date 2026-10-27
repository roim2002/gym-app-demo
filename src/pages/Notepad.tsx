import { Box, Button, Textarea } from "@chakra-ui/react";
import { TitleText } from "../components/TitleText";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { Header } from "../components/Header";
import { BodyBox } from "../components/BodyBox";
import { PrimaryButton } from "../components/PrimaryButton";

export const Notepad = () => {
  const navigate = useNavigate();
  const [input, setInput] = useState(
    () => localStorage.getItem("sessionData") || "",
  );

  // inputが変更されたら保存
  useEffect(() => {
    localStorage.setItem("sessionData", input);
  }, [input]);

  return (
    <Box width="100%" mx="auto" textAlign="center">
      <Header>
        <TitleText>メモ帳</TitleText>
      </Header>
      <BodyBox>
        <Textarea
          color="#000000"
          width="90%"
          placeholder="メモを入力"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
      </BodyBox>

      <Box display="flex" marginTop="20px" justifyContent="center" gap="20px">
        <Button
          width="125px"
          style={{ backgroundColor: "red", color: "white" }}
          onClick={() => setInput("")}
        >
          一括消去
        </Button>
        <PrimaryButton width="125px" onClick={() => navigate("/")}>
          戻る
        </PrimaryButton>
      </Box>
    </Box>
  );
};
