import { ChakraProvider, defaultSystem } from "@chakra-ui/react";
import { BrowserRouter } from "react-router-dom";
import { afterEach, describe, expect, test, vi } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import "@testing-library/jest-dom/vitest";
import { Regist } from "../pages/Regist";

afterEach(cleanup);

// Supabaseのモック
// vi.hoistedを使うことで、モック関数をテストの外側で定義し、テスト内で使用できるようにする
const { mockSignUp } = vi.hoisted(() => ({
  mockSignUp: vi.fn(),
}));

// auth.signUpをモック化
// defaultは、Regist.tsxでimportしているsupabaseのデフォルトエクスポートを指す
// authは、supabase.authを指す
// signUpは、supabase.auth.signUpを指す。
// mockSignUpは、vi.fn()で作成したモック関数を指す。
vi.mock("../utils/supabase", () => ({
  default: {
    auth: {
      signUp: mockSignUp,
    },
  },
}));

describe("Regist", () => {
  test("[正常系]アカウントを登録できる", async () => {
    // 登録成功時の戻り値
    mockSignUp.mockResolvedValue({ error: null });

    render(
      <ChakraProvider value={defaultSystem}>
        <BrowserRouter>
          <Regist />
        </BrowserRouter>
      </ChakraProvider>,
    );

    const user = userEvent.setup();

    // 入力
    await user.type(screen.getByLabelText("名前を入力"), "テスト太郎");
    await user.type(
      screen.getByLabelText("メールアドレスを入力"),
      "test@example.com",
    );
    await user.type(screen.getByLabelText("パスワードを入力"), "password123");

    // 送信
    await user.click(screen.getByRole("button", { name: "送信" }));

    // Supabaseに正しい値が渡されたか
    expect(mockSignUp).toHaveBeenCalledWith({
      email: "test@example.com",
      password: "password123",
      options: {
        data: { name: "テスト太郎" },
      },
    });

    // 成功メッセージが表示されるか
    expect(
      await screen.findByText(
        "登録を受け付けました。確認メールが届いたら、リンクを開いてください。",
      ),
    ).toBeInTheDocument();

    // 登録後にフォームがリセットされるか
    expect(screen.getByLabelText("名前を入力")).toHaveValue("");
    expect(screen.getByLabelText("メールアドレスを入力")).toHaveValue("");
    expect(screen.getByLabelText("パスワードを入力")).toHaveValue("");
  });

  test("[異常系]通信失敗時にエラーが出力される", async () => {
    // 登録成功時の戻り値
    mockSignUp.mockResolvedValue({
      error: { message: "通信に失敗しました。もう一度試してください。" },
    });

    render(
      <ChakraProvider value={defaultSystem}>
        <BrowserRouter>
          <Regist />
        </BrowserRouter>
      </ChakraProvider>,
    );

    const user = userEvent.setup();

    // 入力
    await user.type(screen.getByLabelText("名前を入力"), "テスト太郎");
    await user.type(
      screen.getByLabelText("メールアドレスを入力"),
      "test@example.com",
    );
    await user.type(screen.getByLabelText("パスワードを入力"), "password123");

    // 送信
    await user.click(screen.getByRole("button", { name: "送信" }));

    // Supabaseに正しい値が渡されたか
    expect(mockSignUp).toHaveBeenCalledWith({
      email: "test@example.com",
      password: "password123",
      options: {
        data: { name: "テスト太郎" },
      },
    });

    // 失敗メッセージが表示されるか
    expect(
      await screen.findByText("通信に失敗しました。もう一度試してください。"),
    ).toBeInTheDocument();
  });
});
