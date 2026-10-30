// return値はnumberもしくはnull
export const calcPenaltyCost = (
  year: number | null,
  month: number | null,
  plan: string,
): number | null => {
  // いずれか空ならnullを返す。
  if (!year || !month || !plan) return null;

  if (plan === "premium") return 11000;
  if (plan === "standard") return 5500;

  return null;
};
