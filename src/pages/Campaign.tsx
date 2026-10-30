import {
  Box,
  Button,
  DatePicker,
  Portal,
  Image,
  Text,
  type DateValue,
} from "@chakra-ui/react";
import { TitleText } from "../components/TitleText";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { imageDownload } from "../components/ImageDownload";
import { Header } from "../components/Header";
import { BodyBox } from "../components/BodyBox";
import { PrimaryButton } from "../components/PrimaryButton";

export const Campaign = () => {
  const navigate = useNavigate();
  const [inputDate, setInputDate] = useState<DateValue[]>([]);
  const [currentYear, setCurrentYear] = useState(0);
  const [currentMonth, setCurrentMonth] = useState(0);
  const [imageUrl, setImageUrl] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    if (inputDate.length === 0) return;
    setCurrentYear(inputDate[0].year);
    setCurrentMonth(inputDate[0].month);
    imageDownload({
      year: currentYear,
      month: currentMonth,
      setImageUrl: setImageUrl,
      setErrorMessage,
    });
  }, [inputDate]);

  return (
    <Box width="100%" mx="auto" textAlign="center">
      <Header>
        <TitleText>特典表</TitleText>
      </Header>
      <BodyBox>
        <DatePicker.Root
          width="90%"
          value={inputDate}
          onValueChange={(e) => {
            setInputDate(e.value);
            if (e.value.length === 0) return;
            setCurrentYear(e.value[0].year);
            setCurrentMonth(e.value[0].month);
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
        <Text color="#000000">
          選択中の年: {currentYear}、選択中の月: {currentMonth}
        </Text>
        <Image rounded="md" width="90%" src={imageUrl} alt="" />
        {errorMessage && <Text color="red.500">{errorMessage}</Text>}
      </BodyBox>

      <Box marginTop="20px">
        <PrimaryButton onClick={() => navigate(-1)}>戻る</PrimaryButton>
      </Box>
    </Box>
  );
};
