
export const calcPenaltyCost = (year: string, month: string, plan: string) => {
    
    // 空欄時計算なし
    if (!year || !month || !plan) {
        return 0;
    }
  
    let penaltyCost = 0;

    if (plan === "premium") {
      penaltyCost = 11000; 
    }
  if (plan === "standard") {
    penaltyCost = 5500;
  }
    
  return penaltyCost;
};

// setPenaltyCostにてnullの可能性があると指摘。
// return nullを全て「0」に変更した。