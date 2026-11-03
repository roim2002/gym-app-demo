import { ChakraProvider, defaultSystem } from "@chakra-ui/react";
import { BrowserRouter } from "react-router-dom";
import { afterEach, describe, expect, test, vi } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import "@testing-library/jest-dom/vitest";
import { NewPassword } from "../pages/NewPassword";

afterEach(cleanup);

// Supabaseのモック
// vi.hoistedを使うことで、モック関数をテストの外側で定義し、テスト内で使用できるようにする
const { mockUpdateUser } = vi.hoisted(() => ({
  mockUpdateUser: vi.fn(),
}));

// auth.resetPasswordをモック化
// defaultは、Regist.tsxでimportしているsupabaseのデフォルトエクスポートを指す
// authは、supabase.authを指す
// resetPasswordは、supabase.auth.resetPasswordForEmailを指す。
// mockResetPasswordは、vi.fn()で作成したモック関数を指す。
vi.mock("../utils/supabase", () => ({
  default: {
    auth: {
      updateUser: mockUpdateUser,
    },
  },
}));

describe("NewPassword", () => {
  test("[正常系]パスワードを更新できる", async () => {
    // リセット成功時の戻り値
    mockUpdateUser.mockResolvedValue({ error: null });

    render(
      <ChakraProvider value={defaultSystem}>
        <BrowserRouter>
          <NewPassword />
        </BrowserRouter>
      </ChakraProvider>,
    );

    const user = userEvent.setup();

    // 入力
    await user.type(
      screen.getByLabelText("新しいパスワードを入力"),
      "newpassword123",
    );
    await user.type(
      screen.getByLabelText("新しいパスワードを再入力"),
      "newpassword123",
    );
    // 送信
    await user.click(screen.getByRole("button", { name: "送信" }));

    // Supabaseに正しい値が渡されたか
    expect(mockUpdateUser).toHaveBeenCalledWith({ password: "newpassword123" });

    // 成功メッセージが表示されるか
    expect(
      await screen.findByText("パスワードの再設定が完了しました。"),
    ).toBeInTheDocument();

    // 登録後にフォームがリセットされるか
    expect(screen.getByLabelText("新しいパスワードを入力")).toHaveValue("");
    expect(screen.getByLabelText("新しいパスワードを再入力")).toHaveValue("");
  });

  test("[異常系]現在と同じパスワードを入力した場合", async () => {
    // パスワード変更失敗時の戻り値
    // エラーコードを返しているので、仮の現在のパスワードは不要
    mockUpdateUser.mockResolvedValue({ error: { code: "same_password" } });

    render(
      <ChakraProvider value={defaultSystem}>
        <BrowserRouter>
          <NewPassword />
        </BrowserRouter>
      </ChakraProvider>,
    );

    const user = userEvent.setup();

    // 入力
    await user.type(
      screen.getByLabelText("新しいパスワードを入力"),
      "newpassword123",
    );
    await user.type(
      screen.getByLabelText("新しいパスワードを再入力"),
      "newpassword123",
    );
    // 送信
    await user.click(screen.getByRole("button", { name: "送信" }));

    // Supabaseに正しい値が渡されたか
    expect(mockUpdateUser).toHaveBeenCalledWith({ password: "newpassword123" });

    // 失敗メッセージが表示されるか
    expect(
      await screen.findByText("現在とは異なるパスワードを入力してください。"),
    ).toBeInTheDocument();
  });

  test("[異常系]入力したパスワードが異なる場合", async () => {
    render(
      <ChakraProvider value={defaultSystem}>
        <BrowserRouter>
          <NewPassword />
        </BrowserRouter>
      </ChakraProvider>,
    );

    const user = userEvent.setup();

    // 入力
    await user.type(
      screen.getByLabelText("新しいパスワードを入力"),
      "newpassword123",
    );
    await user.type(
      screen.getByLabelText("新しいパスワードを再入力"),
      "differentpassword456",
    );

    // 送信
    await user.click(screen.getByRole("button", { name: "送信" }));

    // 失敗メッセージが表示されるか
    expect(
      await screen.findByText("パスワードと確認用パスワードが一致しません。"),
    ).toBeInTheDocument();
  });

  test("[異常系]Supabaseのエラーが発生した場合", async () => {
    // パスワード変更失敗時の戻り値
    mockUpdateUser.mockResolvedValue({
      error: { message: "通信に失敗しました。もう一度試してください。" },
    });

    render(
      <ChakraProvider value={defaultSystem}>
        <BrowserRouter>
          <NewPassword />
        </BrowserRouter>
      </ChakraProvider>,
    );

    const user = userEvent.setup();

    // 入力
    await user.type(
      screen.getByLabelText("新しいパスワードを入力"),
      "newpassword123",
    );
    await user.type(
      screen.getByLabelText("新しいパスワードを再入力"),
      "newpassword123",
    );
    // 送信
    await user.click(screen.getByRole("button", { name: "送信" }));

    // Supabaseに正しい値が渡されたか
    expect(mockUpdateUser).toHaveBeenCalledWith({ password: "newpassword123" });

    // 失敗メッセージが表示されるか
    expect(
      await screen.findByText("通信に失敗しました。もう一度試してください。"),
    ).toBeInTheDocument();
  });
});
