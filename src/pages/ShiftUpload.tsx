import {
  Box,
  Button,
  DatePicker,
  Field,
  FileUpload,
  Portal,
  type DateValue,
} from "@chakra-ui/react";
import { TitleText } from "../components/TitleText";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { HiUpload } from "react-icons/hi";
import { shiftUpload } from "../components/ShiftUpload";

export const ShiftUpload = () => {
  const navigate = useNavigate();

  const [year, setYear] = useState(0);
  const [month, setMonth] = useState(0);
  const [inputDate, setInputDate] = useState<DateValue[]>([]);

  const [image, setImage] = useState<File | null>(null);

  return (
    <Box>
      <TitleText>シフト表登録</TitleText>
      <Box>
        <Field.Root>
          <Field.Label>月を選択してください</Field.Label>
          <DatePicker.Root
            maxWidth="20rem"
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
        <Button onClick={() => navigate("/")}>戻る</Button>
        <Button onClick={() => shiftUpload({ year, month, image })}>
          登録
        </Button>
      </Box>
    </Box>
  );
};
