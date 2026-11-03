import { ChakraProvider, defaultSystem } from "@chakra-ui/react";
import { BrowserRouter } from "react-router-dom";
import { afterEach, describe, expect, test, vi } from "vitest";
import { cleanup, render, screen, waitFor } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import { Home } from "../pages/Home";

afterEach(cleanup);

// Supabaseのモック
// vi.hoistedを使うことで、モック関数をテストの外側で定義し、テスト内で使用できるようにする
// mockNavigateは、useNavigateのモック関数を指す。
const { mockGetUser, mockSingle, mockNavigate } = vi.hoisted(() => ({
  mockGetUser: vi.fn(),
  mockSingle: vi.fn(),
  mockNavigate: vi.fn(),
}));

// react-router-domのuseNavigateをモック化
vi.mock("react-router-dom", async (importOriginal) => {
  const actual = await importOriginal<typeof import("react-router-dom")>();

  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});

// auth.getUserをモック化
// defaultは、Home.tsxでimportしているsupabaseのデフォルトエクスポートを指す
// authは、supabase.authを指す
// fromは、supabase.fromを指す(以降も同様)
// mockGetUserは、vi.fn()で作成したモック関数を指す。
// mockGetUserは、vi.fn()で作成したモック関数を指す。
vi.mock("../utils/supabase", () => ({
  default: {
    auth: {
      getUser: mockGetUser,
    },
    from: vi.fn(() => ({
      select: vi.fn(() => ({
        eq: vi.fn(() => ({
          single: mockSingle,
        })),
      })),
    })),
  },
}));

describe("Home", () => {
  test("[正常系]管理者用のボタンが表示される", async () => {
    // ログイン成功時の戻り値
    mockGetUser.mockResolvedValue({
      data: {
        user: { id: "test-user-id" },
      },
      error: null,
    });
    mockSingle.mockResolvedValue({
      data: { is_admin: true },
      error: null,
    });
    render(
      <ChakraProvider value={defaultSystem}>
        <BrowserRouter>
          <Home />
        </BrowserRouter>
      </ChakraProvider>,
    );

    // 管理者用のボタンが表示されるか
    // 特典編集があれば管理者で表示されていると判断
    expect(
      await screen.findByRole("button", { name: "特典編集" }),
    ).toBeInTheDocument();
  });

  test("[正常系]一般用のボタンが表示される", async () => {
    // ログイン成功時の戻り値
    mockGetUser.mockResolvedValue({
      data: {
        user: { id: "test-user-id" },
      },
      error: null,
    });
    mockSingle.mockResolvedValue({
      data: { is_admin: false },
      error: null,
    });
    render(
      <ChakraProvider value={defaultSystem}>
        <BrowserRouter>
          <Home />
        </BrowserRouter>
      </ChakraProvider>,
    );

    // 一般ユーザー用のボタンが表示されるまで待つ
    expect(
      await screen.findByRole("button", { name: "特典一覧" }),
    ).toBeInTheDocument();

    // 管理者専用ボタンが表示されないことを確認
    // findByRoleは見つからなかったらエラーになるので、queryByRoleを使う
    expect(
      screen.queryByRole("button", { name: "特典編集" }),
    ).not.toBeInTheDocument();
  });

  test("[異常系]非ログインユーザーがアクセスした場合", async () => {
    // ログイン失敗時の戻り値
    mockGetUser.mockResolvedValue({
      data: {
        user: null,
      },
      error: null,
    });
    render(
      <ChakraProvider value={defaultSystem}>
        <BrowserRouter>
          <Home />
        </BrowserRouter>
      </ChakraProvider>,
    );

    // ホームにリダイレクトするか
    await waitFor(() => {
      expect(mockNavigate).toHaveBeenCalledWith("/login", {
        replace: true,
      });
    });
  });
});
