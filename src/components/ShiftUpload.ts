import supabase from "../utils/supabase";

export const shiftUpload = async (props: {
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
  console.log("ユーザー情報", user); // ユーザー情報をログに出力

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
      .from("shift-images")
      .upload(filePath, image);
    if (uploadError) throw uploadError;
    // 画像パスと合わせてDBに登録
    const { error: dbError } = await supabase.from("shift").insert({
      year: year,
      month: month,
      image_url: filePath,
    });
    if (dbError) throw dbError;
  } catch (error) {
    console.error("シフト表アップロードエラー", error);
  }
};
