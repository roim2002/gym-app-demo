import { ChakraProvider, defaultSystem } from "@chakra-ui/react";
import { BrowserRouter } from "react-router-dom";
import { beforeEach, describe, expect, test, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import { Announce } from "../pages/Announce";

// Supabaseのモック
// vi.hoistedを使うことで、モック関数をテストの外側で定義し、テスト内で使用できるようにする
const { mockGetAnnounce } = vi.hoisted(() => ({
  mockGetAnnounce: vi.fn(),
}));
vi.mock("../utils/supabase", () => ({
  default: {
    from: vi.fn(() => ({
      select: vi.fn(() => ({
        eq: vi.fn(() => ({
          single: mockGetAnnounce,
        })),
      })),
    })),
  },
}));

describe("Announce", () => {
  // 各テストの前にモックを初期化
  beforeEach(() => {
    vi.resetAllMocks();
  });

  test("[正常系]supabaseに保存した文字が表示される", async () => {
    mockGetAnnounce.mockResolvedValue({
      data: { text: "保存したメモ" },
      error: null,
    });

    render(
      <ChakraProvider value={defaultSystem}>
        <BrowserRouter>
          <Announce />
        </BrowserRouter>
      </ChakraProvider>,
    );
    expect(mockGetAnnounce).toHaveBeenCalled();
    expect(await screen.findByDisplayValue("保存したメモ")).toBeInTheDocument();
  });

  test("[異常系]supabaseと通信に失敗した場合にエラーが表示される", async () => {
    mockGetAnnounce.mockResolvedValue({
      error: { message: "通信に失敗しました" },
    });

    render(
      <ChakraProvider value={defaultSystem}>
        <BrowserRouter>
          <Announce />
        </BrowserRouter>
      </ChakraProvider>,
    );
    expect(
      await screen.findByText(
        "データの取得に失敗しました。(Failed to retrieve information from the table.)",
      ),
    ).toBeInTheDocument();
  });
});
