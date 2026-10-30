import supabase from "../utils/supabase";

export const shiftDownload = async (props: {
  year: number;
  month: number;
  setImageUrl: (url: string) => void;
  setErrorMessage: (message: string) => void;
}) => {
  const { year, month, setImageUrl, setErrorMessage } = props;

  // ユーザーのログインチェック
  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  // 画像URL、エラーメッセージを初期化
  setImageUrl("");
  setErrorMessage("");

  if (userError) {
    console.error("ユーザー未ログインエラー", userError.message);
    return;
  }
  if (!user) return;

  // 画像処理
  if (!year || !month) {
    return;
  }

  // 画像ダウンロード
  const { data: imageData, error: downloadError } = await supabase
    .from("shift")
    .select("image_url")
    .eq("year", year)
    .eq("month", month)
    .single();

  if (downloadError) {
    console.error("画像情報の取得エラー:", downloadError);
    setErrorMessage("画像が存在しません。(Does not exist in the table.)");
    return;
  }

  if (!imageData?.image_url) {
    setErrorMessage("画像が存在しません。(No image URL in the table.)");
    return;
  }

  // 署名付きURLを作成して、画像の有効期限を設定（例: 1時間）
  const { data: urlData, error: urlError } = await supabase.storage
    .from("shift-images")
    .createSignedUrl(imageData.image_url, 3600); //仮URLの有効期限を1時間に設定

  if (urlError) {
    console.error("署名付きURLの作成エラー:", urlError);
    setErrorMessage("画像が存在しません。(No images in storage.)");
    return;
  }
  setImageUrl(urlData.signedUrl); //sinedUrlは署名付きURLを返すプロパティ
};
