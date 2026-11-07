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
  const [month, setMonth] = useState<number | null>(null);
  const [year, setYear] = useState<number | null>(null);
  // 日付計算機能をもったインスタンス(cancellationDate)を作成
  const cancellationDate = new Date(Number(year), Number(month) - 1);

  // 全項目入力時に、解約年月のset関数を実行
  if (year && month && plan) {
    if (plan === "premium") {
      cancellationDate.setFullYear(cancellationDate.getFullYear() + 1);
      cancellationDate.setMonth(cancellationDate.getMonth() - 1);
    } else if (plan === "standard") {
      cancellationDate.setMonth(cancellationDate.getMonth() + 5);
    }
  }

  const joinMonths = createListCollection({
    items: [
      { label: "1月", value: "1" },
      { label: "2月", value: "2" },
      { label: "3月", value: "3" },
      { label: "4月", value: "4" },
      { label: "5月", value: "5" },
      { label: "6月", value: "6" },
      { label: "7月", value: "7" },
      { label: "8月", value: "8" },
      { label: "9月", value: "9" },
      { label: "10月", value: "10" },
      { label: "11月", value: "11" },
      { label: "12月", value: "12" },
    ],
  });

  const joinYears = createListCollection({
    items: [
      { label: "2025年", value: "2025" },
      { label: "2026年", value: "2026" },
      { label: "2027年", value: "2027" },
      { label: "2028年", value: "2028" },
    ],
  });

  const joinPlans = createListCollection({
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
          collection={joinYears}
          width="90%"
          value={[String(year)]}
          onValueChange={(e) => setYear(Number(e.value[0]))}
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
          collection={joinMonths}
          width="90%"
          value={month !== null ? [String(month)] : []}
          onValueChange={(e) =>
            setMonth(e.value.length > 0 ? Number(e.value[0]) : null)
          }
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
          collection={joinPlans}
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
                {joinPlans.items.map((plan) => (
                  <Select.Item color="#757575" item={plan} key={plan.value}>
                    {plan.label}
                    <Select.ItemIndicator />
                  </Select.Item>
                ))}
              </Select.Content>
            </Select.Positioner>
          </Portal>
        </Select.Root>

        {penaltyCost !== null && year && month && (
          <>
            <Text color="#000000" width="90%">
              {cancellationDate.getFullYear()}年
              {cancellationDate.getMonth() + 1}月までに退会すると違約金が
              {penaltyCost}
              円発生します。
            </Text>
            <Text color="#000000" width="90%">
              解約申請は{cancellationDate.getFullYear()}年
              {cancellationDate.getMonth() + 1}月10日から行うと発生しません。
            </Text>
          </>
        )}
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
