import supabase from "../utils/supabase";

export const imageUpload = async (props: {
  year: number;
  month: number;
  image: File | null;
  setMessage: (message: string) => void;
}) => {
  const { year, month, image, setMessage } = props;
  setMessage("");

  // ユーザーIDを取得する
  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError) {
    setMessage("通信に失敗しました");
    return;
  }
  if (!user) return;
  const userId = user.id; // ログイン中のユーザーID

  // 画像処理
  if (!year || !month || !image) {
    setMessage("月、もしくは画像が選択されていません");
    return;
  }

  const filePath = `${userId}/${crypto.randomUUID()}`; // ユニークなファイル名を生成

  // ストレージに画像アップロード
  const { error: uploadError } = await supabase.storage
    .from("campaign-images")
    .upload(filePath, image);

  if (uploadError) {
    console.log(uploadError);
    setMessage(
      "画像のアップロードに失敗しました。(The image could not be saved to storage.)",
    );
    return;
  }
  // 画像パスと合わせてDBに登録
  // upsertにより重複あれば更新。なければ新規追加。
  const { count, error: dbError } = await supabase.from("campaign").upsert(
    {
      year,
      month,
      image_url: filePath,
    },
    { onConflict: "year,month", count: "exact" },
  );

  if (dbError) {
    console.log(dbError);
    setMessage(
      "画像のアップロードに失敗しました。(The image could not be registered in the table.)",
    );
    return;
  }
  // 1件以上更新できない=>管理者じゃない場合
  if (count !== 1) {
    setMessage("更新に失敗しました。(User isn't admin user.)");
    return;
  }
  setMessage("画像のアップロードに成功しました");
};
