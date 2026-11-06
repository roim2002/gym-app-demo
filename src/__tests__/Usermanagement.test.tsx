import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";
import { BrowserRouter } from "react-router-dom";
import { cleanup, render, screen } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import { ChakraProvider, defaultSystem } from "@chakra-ui/react";
import { UserManagement } from "../pages/UserManagement";

afterEach(cleanup);

// Supabaseのモック
// vi.hoistedを使うことで、モック関数をテストの外側で定義し、テスト内で使用できるようにする
const { mockGetUser, mockCheckAdmin, mockFetchUsers, mockSelect } = vi.hoisted(
  () => ({
    mockGetUser: vi.fn(),
    mockCheckAdmin: vi.fn(),
    mockFetchUsers: vi.fn(),
    mockSelect: vi.fn(),
    mockDeleteUser: vi.fn(),
  }),
);

// Supabaseをモック化
vi.mock("../utils/supabase", () => ({
  default: {
    auth: { getUser: mockGetUser },
    from: () => ({ select: mockSelect }),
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

describe("UserManagement", () => {
  // 各テストの前にモックを初期化
  beforeEach(() => {
    vi.resetAllMocks();

    mockSelect.mockImplementation((columns: string) => {
      if (columns === "is_admin") {
        return {
          eq: () => ({ single: mockCheckAdmin }),
        };
      }

      if (columns === "id,name") {
        return mockFetchUsers();
      }

      throw new Error(`想定外の select: ${columns}`);
    });
  });

  test("[正常系]ユーザー一覧を取得できる", async () => {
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
    mockFetchUsers.mockResolvedValue({
      data: [
        { id: "1", name: "太郎" },
        { id: "2", name: "花子" },
      ],
      error: null,
    });

    render(
      <ChakraProvider value={defaultSystem}>
        <BrowserRouter>
          <UserManagement />
        </BrowserRouter>
      </ChakraProvider>,
    );

    // 名前があるか確認
    expect(await screen.findByText("太郎")).toBeInTheDocument();
    expect(screen.getByText("花子")).toBeInTheDocument();
  });
});
