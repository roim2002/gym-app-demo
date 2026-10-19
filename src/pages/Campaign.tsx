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

export const Campaign = () => {
  const navigate = useNavigate();
  const [inputDate, setInputDate] = useState<DateValue[]>([]);
  const [currentYear, setCurrentYear] = useState(0);
  const [currentMonth, setCurrentMonth] = useState(0);
  const [imageUrl, setImageUrl] = useState("");

  useEffect(() => {
    if (inputDate.length === 0) return;
    setCurrentYear(inputDate[0].year);
    setCurrentMonth(inputDate[0].month);
    imageDownload({
      year: currentYear,
      month: currentMonth,
      setImageUrl: setImageUrl,
    });
  }, [inputDate]);

  return (
    <Box>
      <TitleText>特典表</TitleText>
      <Box>
        <DatePicker.Root
          maxWidth="20rem"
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
        <Text>
          選択中の年: {currentYear}、選択中の月: {currentMonth}
        </Text>
        <Image rounded="md" src={imageUrl} alt="" />
      </Box>

      <Button onClick={() => navigate("/")}>戻る</Button>
    </Box>
  );
};
