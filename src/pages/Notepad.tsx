import { Box, Button, Textarea } from "@chakra-ui/react";
import { TitleText } from "../components/TitleText";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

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
    <Box>
      <TitleText>メモ帳</TitleText>
      <Box>
        <Textarea
          placeholder="メモを入力"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <Button
          style={{ backgroundColor: "red", color: "white" }}
          onClick={() => setInput("")}
        >
          一括消去
        </Button>
      </Box>

      <Button onClick={() => navigate("/")}>戻る</Button>
    </Box>
  );
};
