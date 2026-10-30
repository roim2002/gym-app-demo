import "@supabase/functions-js/edge-runtime.d.ts";
import { withSupabase } from "@supabase/server";

export default {
  fetch: withSupabase({ auth: "user" }, async (req, ctx) => {
    // ① 削除対象のユーザーID
    const { userId } = await req.json();

    // ユーザーID正規チェック
    if (
      //userIdが文字列ではない、またはUUID形式として不正ならエラー
      typeof userId !== "string" ||
      !/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(
        userId,
      )
    ) {
      return Response.json({ error: "ユーザーIDが不正です" }, { status: 400 });
    }

    // ② JWTによって認証されたユーザーのIDを取得するコード
    // userClaimsには取得されたユーザー情報が格納されている
    const currentUserId = ctx.userClaims!.id;

    // ③ 操作ユーザーの管理者権限を確認
    // currentUserIdのis_adminを取得
    const { data: authData, error: authError } = await ctx.supabaseAdmin
      .from("profiles")
      .select("is_admin")
      .eq("id", currentUserId)
      .single();

    console.log("管理者チェック結果", {
      currentUserId,
      authData,
      authError,
    });

    if (authError || authData?.is_admin !== true) {
      return Response.json(
        { error: "管理者権限がありません" },
        { status: 403 },
      );
    }

    // ④ 管理者なら対象ユーザーを削除を実行
    const { error: deleteError } =
      await ctx.supabaseAdmin.auth.admin.deleteUser(userId);

    if (deleteError) {
      return Response.json(
        { error: "ユーザーの削除に失敗しました" },
        { status: 500 },
      );
    }

    return Response.json({
      message: "ユーザーを削除しました",
    });
  }),
};
