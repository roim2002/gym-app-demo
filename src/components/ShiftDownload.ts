import supabase from "../utils/supabase";

export const shiftDownload = async (props: {
  year: number;
  month: number;
  setImageUrl: (url: string) => void;
}) => {
  const { year, month, setImageUrl } = props;

  // ユーザーのログインチェック
  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  // 画像URLを初期化
  setImageUrl("");

  if (userError) {
    console.error("ユーザー未ログインエラー", userError.message);
    return;
  }
  if (!user) return;

  // 画像処理
  try {
    if (!year || !month) {
      return;
    }

    // 画像ダウンロード
    const { data: imageData, error: downloadError } = await supabase
      .from("shift")
      .select("image_url")
      .eq("year", year)
      .eq("month", month)
      .maybeSingle(); // maybeSingle()を使用して、結果が1件または0件の場合に対応

    console.log("検索年月:", year, month);
    console.log("取得結果:", JSON.stringify(imageData));

    if (downloadError) {
      throw downloadError;
    }
    if (!imageData?.image_url) {
      console.log("画像がない");
      setImageUrl("");
      return;
    }

    // 署名付きURLを作成して、画像の有効期限を設定（例: 1時間）
    const { data: urlData, error: urlError } = await supabase.storage
      .from("shift-images")
      .createSignedUrl(imageData.image_url, 3600); //仮URLの有効期限を1時間に設定

    if (urlError) throw urlError;
    setImageUrl(urlData.signedUrl); //sinedUrlは署名付きURLを返すプロパティ

    console.log("画像URL:", imageData?.image_url);
  } catch (error) {
    console.error("画像ダウンロードエラー", error);
  }
};
