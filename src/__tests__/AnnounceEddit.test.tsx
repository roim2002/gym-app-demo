import { beforeEach, describe, expect, test, vi } from "vitest";
import { BrowserRouter } from "react-router-dom";
import { render, waitFor } from "@testing-library/react";
import { ChakraProvider, defaultSystem } from "@chakra-ui/react";
import { AnnounceEddit } from "../pages/AnnounceEddit";

// Supabaseのモック
// vi.hoistedを使うことで、モック関数をテストの外側で定義し、テスト内で使用できるようにする
const { mockGetUser, mockUploadText, mockCheckAdmin } = vi.hoisted(() => ({
  mockGetUser: vi.fn(),
  mockUploadText: vi.fn(),
  mockCheckAdmin: vi.fn(),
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
        })),
      })),
      update: vi.fn(() => ({
        eq: mockUploadText,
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
    vi.resetAllMocks();
  });

  test("[正常系]テキストが正常に登録できる", async () => {
    // ログイン済みユーザーを用意
    mockGetUser.mockResolvedValue({
      data: { user: { id: "test-user" } },
      error: null,
    });

    // DBにテキストを登録するモックを設定
    mockUploadText.mockResolvedValue({
      text: "テストテキスト",
      count: 1,
      error: null,
    });
    const setMessage = vi.fn();
    render(
      <ChakraProvider value={defaultSystem}>
        <BrowserRouter>
          <AnnounceEddit />
        </BrowserRouter>
      </ChakraProvider>,
    );

    // テキストが正しくDBに登録されたか
    expect(mockUploadText).toHaveBeenCalledWith(
      {
        text: "テストテキスト",
      },
      { count: "exact" },
    );

    // 成功メッセージがあるか
    expect(setMessage).toHaveBeenLastCalledWith("正常に登録されました。");
  });
});
