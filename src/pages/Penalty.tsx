import {
  Box,
  Button,
  createListCollection,
  Portal,
  Select,
  Text,
} from "@chakra-ui/react";
import { TitleText } from "../components/TitleText";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { calcPenaltyCost } from "../components/PenaltyCalc";

export const Penalty = () => {
  const navigate = useNavigate();
  const [plan, setPlan] = useState("");
  const [penaltyCost, setPenaltyCost] = useState(0);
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
    <Box>
      <TitleText>解約月計算機能</TitleText>
      <Box>
        <Select.Root
          collection={joinMonths}
          size="sm"
          width="320px"
          value={[month]}
          onValueChange={(e) => setMonth(e.value[0])}
        >
          <Select.HiddenSelect />
          <Select.Label>入会月を選択</Select.Label>
          <Select.Control>
            <Select.Trigger>
              <Select.ValueText placeholder="入会月" />
            </Select.Trigger>
            <Select.IndicatorGroup>
              <Select.Indicator />
            </Select.IndicatorGroup>
          </Select.Control>
          <Portal>
            <Select.Positioner>
              <Select.Content>
                {joinMonths.items.map((joinMonth) => (
                  <Select.Item item={joinMonth} key={joinMonth.value}>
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
          size="sm"
          width="320px"
          value={[year]}
          onValueChange={(e) => setYear(e.value[0])}
        >
          <Select.HiddenSelect />
          <Select.Label>入会年を選択</Select.Label>
          <Select.Control>
            <Select.Trigger>
              <Select.ValueText placeholder="入会年" />
            </Select.Trigger>
            <Select.IndicatorGroup>
              <Select.Indicator />
            </Select.IndicatorGroup>
          </Select.Control>
          <Portal>
            <Select.Positioner>
              <Select.Content>
                {joinYears.items.map((joinYear) => (
                  <Select.Item item={joinYear} key={joinYear.value}>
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
          size="sm"
          width="320px"
          value={[plan]}
          onValueChange={(e) => setPlan(e.value[0])}
        >
          <Select.HiddenSelect />
          <Select.Label>プランを選択</Select.Label>
          <Select.Control>
            <Select.Trigger>
              <Select.ValueText placeholder="加入中プラン" />
            </Select.Trigger>
            <Select.IndicatorGroup>
              <Select.Indicator />
            </Select.IndicatorGroup>
          </Select.Control>
          <Portal>
            <Select.Positioner>
              <Select.Content>
                {plans.items.map((plan) => (
                  <Select.Item item={plan} key={plan.value}>
                    {plan.label}
                    <Select.ItemIndicator />
                  </Select.Item>
                ))}
              </Select.Content>
            </Select.Positioner>
          </Portal>
        </Select.Root>

        {(penaltyCost && plan === "premium" && (
          <Text>
            {year + 1}年{month}月までに退会すると違約金が{penaltyCost}
            円発生します。
          </Text>
        )) ||
          (penaltyCost && plan === "standard" && (
            <Text>
              {year}年{month + 6}月までに退会すると違約金が{penaltyCost}
              円発生します。
            </Text>
          ))}

        {(penaltyCost && plan === "premium" && (
          <Text>
            解約申請は{Number(year) + 1}年{month}月10日から行うと発生しません。
          </Text>
        )) ||
          (penaltyCost && plan === "standard" && (
            <Text>
              解約申請は{Number(year)}年{month + 6}
              月10日から行うと発生しません。
            </Text>
          ))}
      </Box>

      <Button onClick={() => navigate("/")}>戻る</Button>
    </Box>
  );
};

/** 実装内容
 * supabaseより、プレミアムプラン、スタンダードプランの解約金を取得
 * 入会月を入力して、ステートとして保持。この時react-hook-formを使う
 * 入会月に年数+1、月数そのままの10日から解約金が無料ですと表示。
 * 例えば2026年1月入会なら、
 * 2027年1月からの解約金が無料。10日までに公式LINEへ連絡すると解約金の払い戻しが可能と表示する。
 * ここは要チェック。
 **/

/**
 * Select.Rootにvalue={[month]}とonValueChange={(e) => setMonth(e.value[0])}
 * を追加したのは、ステートとして入力値を管理するため。
 */
