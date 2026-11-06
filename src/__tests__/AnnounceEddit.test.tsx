import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";
import { BrowserRouter } from "react-router-dom";
import { cleanup, render, screen, waitFor } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import { ChakraProvider, defaultSystem } from "@chakra-ui/react";
import { AnnounceEddit } from "../pages/AnnounceEddit";
import userEvent from "@testing-library/user-event";

afterEach(cleanup);

// Supabaseのモック
// vi.hoistedを使うことで、モック関数をテストの外側で定義し、テスト内で使用できるようにする
const { mockGetUser, mockCheckAdmin, mockFetchData, mockUpdateData } =
  vi.hoisted(() => ({
    mockGetUser: vi.fn(),
    mockCheckAdmin: vi.fn(),
    mockFetchData: vi.fn(),
    mockUpdateData: vi.fn(),
  }));

// Supabaseをモック化
vi.mock("../utils/supabase", () => ({
  default: {
    auth: {
      getUser: mockGetUser,
    },

    // 画像URLのDB登録処理および管理者チェックのモック
    from: vi.fn(() => ({
      select: vi.fn(() => ({
        eq: vi.fn(() => ({
          single: mockCheckAdmin,
          maybeSingle: mockFetchData,
        })),
      })),
      update: vi.fn(() => ({
        eq: mockUpdateData,
      })),
    })),
  },
}));

//　react-router-dom の useNavigate をモック化する
const mockNavigate = vi.fn();
vi.mock("react-router-dom", async (importOriginal) => {
  const actual = await importOriginal<typeof import("react-router-dom")>();
  return {
    ...actual,
    useNavigate: () => mockNavigate, // useNavigate が呼ばれたら mockNavigate を返す
  };
});

describe("AnnounceEddit", () => {
  // 各テストの前にモックを初期化
  beforeEach(() => {
    vi.clearAllMocks();
  });

  test("[正常系]テキストが正常に登録できる", async () => {
    // ログイン済みユーザーを用意
    mockGetUser.mockResolvedValue({
      data: { user: { id: "test-user" } },
      error: null,
    });
    // 管理者判定
    mockCheckAdmin.mockResolvedValue({
      data: { is_admin: true },
      error: null,
    });
    // 保存済みの情報
    mockFetchData.mockResolvedValue({
      data: { text: "こんにちは" },
      error: null,
    });
    // count:1を指定することで1件のみ更新されたとする
    mockUpdateData.mockResolvedValue({ count: 1, error: null });

    render(
      <ChakraProvider value={defaultSystem}>
        <BrowserRouter>
          <AnnounceEddit />
        </BrowserRouter>
      </ChakraProvider>,
    );

    const textarea = await screen.findByDisplayValue("こんにちは");
    // ユーザーがonSubmitボタンを押す
    const user = userEvent.setup();
    // 入力内容を変更して送信
    await user.clear(textarea);
    await user.type(textarea, "こんにちは、みなさん。");
    await user.click(screen.getByRole("button", { name: "送信" }));

    // 送信後に確認
    expect(mockUpdateData).toHaveBeenCalledWith("id", 1);

    // 成功メッセージがあるか
    expect(
      await screen.findByText("正常に登録されました。"),
    ).toBeInTheDocument();
  });

  test("[正常系]テキストの変更がなくても更新できるか", async () => {
    // ログイン済みユーザーを用意
    mockGetUser.mockResolvedValue({
      data: { user: { id: "test-user" } },
      error: null,
    });
    // 管理者判定
    mockCheckAdmin.mockResolvedValue({
      data: { is_admin: true },
      error: null,
    });
    // 保存済みの情報
    mockFetchData.mockResolvedValue({
      data: { text: "こんにちは" },
      error: null,
    });
    // count:1を指定することで1件のみ更新されたとする
    mockUpdateData.mockResolvedValue({ count: 1, error: null });

    render(
      <ChakraProvider value={defaultSystem}>
        <BrowserRouter>
          <AnnounceEddit />
        </BrowserRouter>
      </ChakraProvider>,
    );
    // 読み込み中...を待つため、テキスト表示を待つ
    await screen.findByDisplayValue("こんにちは");

    const user = userEvent.setup();
    await user.click(screen.getByRole("button", { name: "送信" }));

    // 送信後に確認
    expect(mockUpdateData).toHaveBeenCalledWith("id", 1);

    // 成功メッセージがあるか
    expect(
      await screen.findByText("正常に登録されました。"),
    ).toBeInTheDocument();
  });

  test("[異常系]更新に失敗した場合エラーが表示される", async () => {
    // ログイン済みユーザーを用意
    mockGetUser.mockResolvedValue({
      data: { user: { id: "test-user" } },
      error: null,
    });
    // 管理者判定
    mockCheckAdmin.mockResolvedValue({
      data: { is_admin: true },
      error: null,
    });
    // 保存済みの情報の取得
    mockFetchData.mockResolvedValue({
      data: { text: "こんにちは" },
      error: null,
    });
    // 1件更新できない=>エラーを想定
    mockUpdateData.mockResolvedValue({
      count: 0,
      error: { message: "更新に失敗" },
    });

    render(
      <ChakraProvider value={defaultSystem}>
        <BrowserRouter>
          <AnnounceEddit />
        </BrowserRouter>
      </ChakraProvider>,
    );
    // 読み込み中...を待つため、テキスト表示を待つ
    await screen.findByDisplayValue("こんにちは");

    const user = userEvent.setup();
    await user.click(screen.getByRole("button", { name: "送信" }));

    // 送信後に確認
    expect(mockUpdateData).toHaveBeenCalled();

    // 失敗メッセージがあるか
    expect(
      await screen.findByText("更新に失敗しました。(Update failed.)"),
    ).toBeInTheDocument();
  });

  test("[異常系]一般ユーザーがアクセスした場合リダイレクトする", async () => {
    // ログイン済みユーザーを用意
    mockGetUser.mockResolvedValue({
      data: { user: { id: "test-user" } },
      error: null,
    });
    // 管理者判定
    mockCheckAdmin.mockResolvedValue({
      data: { is_admin: false },
      error: null,
    });
    // 保存済みの情報
    mockFetchData.mockResolvedValue({
      data: { text: "こんにちは" },
      error: null,
    });
    // count:1を指定することで1件のみ更新されたとする
    mockUpdateData.mockResolvedValue({ count: 1, error: null });

    render(
      <ChakraProvider value={defaultSystem}>
        <BrowserRouter>
          <AnnounceEddit />
        </BrowserRouter>
      </ChakraProvider>,
    );

    // 管理者判定が呼ばれるまで待機
    await waitFor(() => {
      expect(mockCheckAdmin).toHaveBeenCalled();
    });

    // リダイレクトするか
    await waitFor(() => {
      expect(mockNavigate).toHaveBeenCalledWith("/login", {
        replace: true,
      });
    });
  });
});
