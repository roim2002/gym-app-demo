import { Box, Button, Field, Input, Text } from "@chakra-ui/react";

export const Penalty = () => {
  return (
    <Box>
      <p>解約金計算ページ</p>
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
