import { Box, Text } from "@chakra-ui/react";
import { Header } from "../components/Header";
import { TitleText } from "../components/TitleText";
import { PrimaryButton } from "../components/PrimaryButton";
import { useNavigate } from "react-router-dom";

export const NotFound = () => {
  const navigate = useNavigate();
  return (
    <Box width="100%" mx="auto" textAlign="center">
      <Header>
        <TitleText>404 NOT FOUND</TitleText>
      </Header>
      <Text color="#000000">お探しのページは見つかりませんでした</Text>
      <Box marginTop="20px">
        <PrimaryButton onClick={() => navigate(-1)}>戻る</PrimaryButton>
      </Box>
    </Box>
  );
};
