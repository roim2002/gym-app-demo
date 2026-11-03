import { ChakraProvider, defaultSystem } from "@chakra-ui/react";
import { BrowserRouter } from "react-router-dom";
import { afterEach, describe, expect, test, vi } from "vitest";
import { cleanup, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import "@testing-library/jest-dom/vitest";
import { Login } from "../pages/Login";

afterEach(cleanup);

// Supabaseのモック
// vi.hoistedを使うことで、モック関数をテストの外側で定義し、テスト内で使用できるようにする
// mockNavigateは、useNavigateのモック関数を指す。
const { mockSignInWithPassword, mockNavigate } = vi.hoisted(() => ({
  mockSignInWithPassword: vi.fn(),
  mockNavigate: vi.fn(),
}));

// auth.resetPasswordをモック化
// defaultは、Regist.tsxでimportしているsupabaseのデフォルトエクスポートを指す
// authは、supabase.authを指す
// resetPasswordは、supabase.auth.resetPasswordForEmailを指す。
// mockResetPasswordは、vi.fn()で作成したモック関数を指す。
vi.mock("../utils/supabase", () => ({
  default: {
    auth: {
      signInWithPassword: mockSignInWithPassword,
    },
  },
}));

// react-router-domのuseNavigateをモック化
vi.mock("react-router-dom", async (importOriginal) => {
  const actual = await importOriginal<typeof import("react-router-dom")>();

  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});

describe("Login", () => {
  test("[正常系]ログインができる", async () => {
    // ログイン成功時の戻り値
    mockSignInWithPassword.mockResolvedValue({ error: null });
    render(
      <ChakraProvider value={defaultSystem}>
        <BrowserRouter>
          <Login />
        </BrowserRouter>
      </ChakraProvider>,
    );

    const user = userEvent.setup();

    // 入力
    await user.type(
      screen.getByLabelText("メールアドレスを入力"),
      "user@example.com",
    );
    await user.type(screen.getByLabelText("パスワードを入力"), "password123");
    // 送信
    await user.click(screen.getByRole("button", { name: "ログイン" }));

    // Supabaseに正しい値が渡されたか
    expect(mockSignInWithPassword).toHaveBeenCalledWith({
      email: "user@example.com",
      password: "password123",
    });

    // ホームにリダイレクトするか
    await waitFor(() => {
      expect(mockNavigate).toHaveBeenCalledWith("/");
    });
  });

  test("[異常系]パスワードを誤りログインに失敗する", async () => {
    // ログイン失敗時の戻り値
    mockSignInWithPassword.mockResolvedValue({
      error: { message: "ログインに失敗しました" },
    });
    render(
      <ChakraProvider value={defaultSystem}>
        <BrowserRouter>
          <Login />
        </BrowserRouter>
      </ChakraProvider>,
    );

    const user = userEvent.setup();

    // 入力
    await user.type(
      screen.getByLabelText("メールアドレスを入力"),
      "user@example.com",
    );
    await user.type(screen.getByLabelText("パスワードを入力"), "password123");
    // 送信
    await user.click(screen.getByRole("button", { name: "ログイン" }));

    // Supabaseに値が渡されたか
    expect(mockSignInWithPassword).toHaveBeenCalledWith({
      email: "user@example.com",
      password: "password123",
    });

    // 失敗してメッセージが表示されるか
    expect(screen.getByText("ログインに失敗しました")).toBeInTheDocument();
  });
});
