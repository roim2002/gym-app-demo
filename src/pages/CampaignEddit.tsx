import {
  Box,
  Button,
  DatePicker,
  Field,
  FileUpload,
  Portal,
  Text,
  type DateValue,
} from "@chakra-ui/react";
import { TitleText } from "../components/TitleText";
import { imageUpload } from "../components/ImageUpload";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { HiUpload } from "react-icons/hi";
import { Header } from "../components/Header";
import { BodyBox } from "../components/BodyBox";
import { PrimaryButton } from "../components/PrimaryButton";
import supabase from "../utils/supabase";

export const CampaignEddit = () => {
  const navigate = useNavigate();

  const [year, setYear] = useState(0);
  const [month, setMonth] = useState(0);
  const [inputDate, setInputDate] = useState<DateValue[]>([]);
  const [message, setMessage] = useState("");

  const [image, setImage] = useState<File | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // 認証状態の確認とリダイレクト
  useEffect(() => {
    const checkAdmin = async () => {
      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();

      // 未認証ユーザーを弾く
      if (userError || !user) {
        navigate("/login", { replace: true });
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
        navigate("/login", { replace: true });
        return;
      }
      // 管理者なら画面を表示
      setIsLoading(false);
    };
    checkAdmin();
  }, [navigate]);

  if (isLoading) {
    return <Text>読み込み中...</Text>;
  }

  return (
    <Box width="100%" mx="auto" textAlign="center">
      <Header>
        <TitleText>特典編集</TitleText>
      </Header>
      <BodyBox>
        <Field.Root width="90%">
          <Field.Label color="#000000">月を選択してください</Field.Label>
          <DatePicker.Root
            value={inputDate}
            onValueChange={(e) => {
              setInputDate(e.value);
              if (e.value.length === 0) return;
              setYear(e.value[0].year);
              setMonth(e.value[0].month);
            }}
            defaultView="month"
            minView="month"
          >
            <DatePicker.Control>
              <DatePicker.Trigger asChild unstyled>
                <Button
                  variant="outline"
                  width="full"
                  justifyContent="flex-start"
                >
                  <DatePicker.ValueText placeholder="年/月を選択" />
                </Button>
              </DatePicker.Trigger>
            </DatePicker.Control>
            <Portal>
              <DatePicker.Positioner>
                <DatePicker.Content>
                  <DatePicker.View view="month">
                    <DatePicker.Header />
                    <DatePicker.MonthTable />
                  </DatePicker.View>
                  <DatePicker.View view="year">
                    <DatePicker.Header />
                    <DatePicker.YearTable />
                  </DatePicker.View>
                </DatePicker.Content>
              </DatePicker.Positioner>
            </Portal>
          </DatePicker.Root>
          <FileUpload.Root onFileChange={(e) => setImage(e.acceptedFiles[0])}>
            <FileUpload.HiddenInput />
            <FileUpload.Trigger asChild>
              <Button variant="outline" size="sm">
                <HiUpload />
                画像を添付してください
              </Button>
            </FileUpload.Trigger>
            <FileUpload.List />
          </FileUpload.Root>
        </Field.Root>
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
        <PrimaryButton
          width="100px"
          onClick={() => imageUpload({ year, month, image, setMessage })}
        >
          送信
        </PrimaryButton>
      </Box>
    </Box>
  );
};
