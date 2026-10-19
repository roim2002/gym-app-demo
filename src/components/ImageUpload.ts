import supabase from "../utils/supabase";

export const imageUpload = async (props: {
  year: number;
  month: number;
  image: File | null;
}) => {
  const { year, month, image } = props;

  // ユーザーIDを取得する
  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();
  // なぜ{user}

  if (userError) {
    console.error("ユーザーID取得エラー", userError.message);
    return;
  }
  if (!user) return;
  const userId = user.id; // ログイン中のユーザーID

  // 画像処理
  try {
    if (!year || !month || !image) {
      return;
    }

    const filePath = `${userId}/${crypto.randomUUID()}`; // ユニークなファイル名を生成

    // 画像アップロード
    const { error: uploadError } = await supabase.storage
      .from("campaign-images")
      .upload(filePath, image);
    if (uploadError) throw uploadError;
    // 画像パスと合わせてDBに登録
    const { error: dbError } = await supabase.from("campaign").insert({
      year: year,
      month: month,
      image_url: filePath,
    });
    if (dbError) throw dbError;
  } catch (error) {
    console.error("画像アップロードエラー", error);
  }
};
