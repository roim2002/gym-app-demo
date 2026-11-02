import { useEffect, useState } from "react";
import { Navigate, Outlet } from "react-router-dom";
import supabase from "../utils/supabase";

export const ProtectedRoute = () => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);

  //   認証状態を確認する
  useEffect(() => {
    const checkAuth = async () => {
      const {
        data: { user },
        error,
      } = await supabase.auth.getUser();

      setIsAuthenticated(!error && !!user);
    };

    checkAuth();
  }, []);

  if (isAuthenticated === null) {
    return <div>読み込み中...</div>;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  //   認証済みの場合アクセウス先を表示
  return <Outlet />;
};
