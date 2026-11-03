import { ChakraProvider, defaultSystem } from "@chakra-ui/react";
import { BrowserRouter } from "react-router-dom";
import { afterEach, describe, expect, test, vi } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import "@testing-library/jest-dom/vitest";
import { PasswordReset } from "../pages/PasswordReset";

afterEach(cleanup);

// Supabaseのモック
// vi.hoistedを使うことで、モック関数をテストの外側で定義し、テスト内で使用できるようにする
const { mockResetPassword } = vi.hoisted(() => ({
  mockResetPassword: vi.fn(),
}));

// auth.resetPasswordをモック化
// defaultは、Regist.tsxでimportしているsupabaseのデフォルトエクスポートを指す
// authは、supabase.authを指す
// resetPasswordは、supabase.auth.resetPasswordForEmailを指す。
// mockResetPasswordは、vi.fn()で作成したモック関数を指す。
vi.mock("../utils/supabase", () => ({
  default: {
    auth: {
      resetPasswordForEmail: mockResetPassword,
    },
  },
}));

describe("PasswordReset", () => {
  test("[正常系]メールアドレスを送信できる", async () => {
    // リセット成功時の戻り値
    mockResetPassword.mockResolvedValue({ error: null });

    render(
      <ChakraProvider value={defaultSystem}>
        <BrowserRouter>
          <PasswordReset />
        </BrowserRouter>
      </ChakraProvider>,
    );

    const user = userEvent.setup();

    // 入力
    await user.type(
      screen.getByLabelText("メールアドレスを入力"),
      "test@example.com",
    );
    // 送信
    await user.click(screen.getByRole("button", { name: "送信" }));

    // Supabaseに正しい値が渡されたか
    // メールアドレスとリダイレクトURLが正しいかを確認
    expect(mockResetPassword).toHaveBeenCalledWith("test@example.com", {
      redirectTo: "http://localhost:3000/newpassword",
    });

    // 成功メッセージが表示されるか
    expect(
      await screen.findByText(
        "入力されたメールアドレスが登録されている場合、再設定メールを送信します。メールをご確認ください。",
      ),
    ).toBeInTheDocument();

    // 登録後にフォームがリセットされるか
    expect(screen.getByLabelText("メールアドレスを入力")).toHaveValue("");
  });

  test("[正常系]メールアドレスを送信できる", async () => {
    // リセット成功時の戻り値
    mockResetPassword.mockResolvedValue({
      error: { message: "通信に失敗しました。もう一度試してください。" },
    });

    render(
      <ChakraProvider value={defaultSystem}>
        <BrowserRouter>
          <PasswordReset />
        </BrowserRouter>
      </ChakraProvider>,
    );

    const user = userEvent.setup();

    // 入力
    await user.type(
      screen.getByLabelText("メールアドレスを入力"),
      "test@example.com",
    );
    // 送信
    await user.click(screen.getByRole("button", { name: "送信" }));

    // Supabaseに正しい値が渡されたか
    // メールアドレスとリダイレクトURLが正しいかを確認
    expect(mockResetPassword).toHaveBeenCalledWith("test@example.com", {
      redirectTo: "http://localhost:3000/newpassword",
    });

    // 失敗メッセージが表示されるか
    expect(
      await screen.findByText("通信に失敗しました。もう一度試してください。"),
    ).toBeInTheDocument();
  });
});
