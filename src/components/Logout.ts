import supabase from "../utils/supabase";

export const Logout = async () => {
  const { error } = await supabase.auth.signOut();
  if (error) {
    console.log("ログアウトエラー", error.message);
    return;
  }
  window.location.href = "/login";
};
