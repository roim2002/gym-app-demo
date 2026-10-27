import {
  Box,
  createListCollection,
  Portal,
  Select,
  Text,
} from "@chakra-ui/react";
import { TitleText } from "../components/TitleText";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { calcPenaltyCost } from "../components/PenaltyCalc";
import { Header } from "../components/Header";
import { BodyBox } from "../components/BodyBox";
import { PrimaryButton } from "../components/PrimaryButton";

export const Penalty = () => {
  const navigate = useNavigate();
  const [plan, setPlan] = useState("");
  const [penaltyCost, setPenaltyCost] = useState<number | null>(null);
  const [month, setMonth] = useState("");
  const [year, setYear] = useState("");

  const joinMonths = createListCollection({
    items: [
      { label: "1月", value: 1 },
      { label: "2月", value: 2 },
      { label: "3月", value: 3 },
      { label: "4月", value: 4 },
      { label: "5月", value: 5 },
      { label: "6月", value: 6 },
      { label: "7月", value: 7 },
      { label: "8月", value: 8 },
      { label: "9月", value: 9 },
      { label: "10月", value: 10 },
      { label: "11月", value: 11 },
      { label: "12月", value: 12 },
    ],
  });

  const joinYears = createListCollection({
    items: [
      { label: "2025年", value: 2025 },
      { label: "2026年", value: 2026 },
      { label: "2027年", value: 2027 },
      { label: "2028年", value: 2028 },
    ],
  });

  const plans = createListCollection({
    items: [
      { label: "プレミアムプラン", value: "premium" },
      { label: "スタンダードプラン", value: "standard" },
    ],
  });

  useEffect(() => {
    setPenaltyCost(calcPenaltyCost(year, month, plan));
  }, [year, month, plan]);

  return (
    <Box width="100%" mx="auto" textAlign="center">
      <Header>
        <TitleText>解約月計算機能</TitleText>
      </Header>
      <BodyBox>
        <Select.Root
          collection={joinMonths}
          width="90%"
          value={[month]}
          onValueChange={(e) => setMonth(e.value[0])}
        >
          <Select.HiddenSelect />
          <Select.Label color="#757575" textAlign="left">
            入会月を選択
          </Select.Label>
          <Select.Control>
            <Select.Trigger>
              <Select.ValueText color="#757575" placeholder="入会月" />
            </Select.Trigger>
            <Select.IndicatorGroup>
              <Select.Indicator />
            </Select.IndicatorGroup>
          </Select.Control>
          <Portal>
            <Select.Positioner>
              <Select.Content>
                {joinMonths.items.map((joinMonth) => (
                  <Select.Item
                    color="#757575"
                    item={joinMonth}
                    key={joinMonth.value}
                  >
                    {joinMonth.label}
                    <Select.ItemIndicator />
                  </Select.Item>
                ))}
              </Select.Content>
            </Select.Positioner>
          </Portal>
        </Select.Root>

        <Select.Root
          collection={joinYears}
          width="90%"
          value={[year]}
          onValueChange={(e) => setYear(e.value[0])}
        >
          <Select.HiddenSelect />
          <Select.Label color="#757575" textAlign="left">
            入会年を選択
          </Select.Label>
          <Select.Control>
            <Select.Trigger>
              <Select.ValueText color="#757575" placeholder="入会年" />
            </Select.Trigger>
            <Select.IndicatorGroup>
              <Select.Indicator />
            </Select.IndicatorGroup>
          </Select.Control>
          <Portal>
            <Select.Positioner>
              <Select.Content>
                {joinYears.items.map((joinYear) => (
                  <Select.Item
                    color="#757575"
                    item={joinYear}
                    key={joinYear.value}
                  >
                    {joinYear.label}
                    <Select.ItemIndicator />
                  </Select.Item>
                ))}
              </Select.Content>
            </Select.Positioner>
          </Portal>
        </Select.Root>

        <Select.Root
          collection={plans}
          width="90%"
          value={[plan]}
          onValueChange={(e) => setPlan(e.value[0])}
        >
          <Select.HiddenSelect />
          <Select.Label color="#757575" textAlign="left">
            プランを選択
          </Select.Label>
          <Select.Control>
            <Select.Trigger>
              <Select.ValueText color="#757575" placeholder="加入中プラン" />
            </Select.Trigger>
            <Select.IndicatorGroup>
              <Select.Indicator />
            </Select.IndicatorGroup>
          </Select.Control>
          <Portal>
            <Select.Positioner>
              <Select.Content>
                {plans.items.map((plan) => (
                  <Select.Item color="#757575" item={plan} key={plan.value}>
                    {plan.label}
                    <Select.ItemIndicator />
                  </Select.Item>
                ))}
              </Select.Content>
            </Select.Positioner>
          </Portal>
        </Select.Root>

        {(penaltyCost && plan === "premium" && (
          <Text color="#000000" width="90%">
            {year + 1}年{month}月までに退会すると違約金が{penaltyCost}
            円発生します。
          </Text>
        )) ||
          (penaltyCost && plan === "standard" && (
            <Text color="#000000" width="90%">
              {year}年{month + 6}月までに退会すると違約金が{penaltyCost}
              円発生します。
            </Text>
          ))}

        {(penaltyCost && plan === "premium" && (
          <Text color="#000000" width="90%">
            解約申請は{Number(year) + 1}年{month}月10日から行うと発生しません。
          </Text>
        )) ||
          (penaltyCost && plan === "standard" && (
            <Text color="#000000" width="90%">
              解約申請は{Number(year)}年{month + 6}
              月10日から行うと発生しません。
            </Text>
          ))}
      </BodyBox>

      <Box marginTop="20px">
        <PrimaryButton onClick={() => navigate(-1)}>戻る</PrimaryButton>
      </Box>
    </Box>
  );
};

/**
 * Select.Rootにvalue={[month]}とonValueChange={(e) => setMonth(e.value[0])}
 * を追加したのは、ステートとして入力値を管理するため。
 */
