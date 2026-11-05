import { beforeEach, describe, expect, test, vi } from "vitest";
import { imageDownload } from "../components/ImageDownload";

// Supabaseのモック
// vi.hoistedを使うことで、モック関数をテストの外側で定義し、テスト内で使用できるようにする
const { mockGetUser, mockSingle, mockCreateSignedUrl, mockEq } = vi.hoisted(
  () => ({
    mockGetUser: vi.fn(),
    mockSingle: vi.fn(),
    mockCreateSignedUrl: vi.fn(),
    mockEq: vi.fn(),
  }),
);

// Supabaseをモック化
vi.mock("../utils/supabase", () => ({
  default: {
    auth: {
      getUser: mockGetUser,
    },

    // データベース操作
    from: vi.fn(() => ({
      select: vi.fn(() => ({
        eq: mockEq,
      })),
    })),

    // Storage操作
    storage: {
      from: vi.fn(() => ({
        createSignedUrl: mockCreateSignedUrl,
      })),
    },
  },
}));

describe("imageDownload", () => {
  // 各テストの前にモックを初期化
  beforeEach(() => {
    vi.resetAllMocks();

    // eq()を連続して呼び出せるようにする
    mockEq.mockReturnValue({
      eq: mockEq,
      single: mockSingle,
    });

    // ログイン済みユーザーを用意
    mockGetUser.mockResolvedValue({
      data: { user: { id: "test-user" } },
      error: null,
    });
  });

  test("[正常系]画像の署名付きURLを取得できる", async () => {
    // DBから画像の保存先を取得
    mockSingle.mockResolvedValue({
      data: { image_url: "test-image-url" },
      error: null,
    });

    // Storageから署名付きURLを取得
    mockCreateSignedUrl.mockResolvedValue({
      data: { signedUrl: "test-signed-url" },
      error: null,
    });

    // ReactのsetStateの代わり
    const setImageUrl = vi.fn();
    const setErrorMessage = vi.fn();

    // テスト対象の関数を実行
    await imageDownload({
      year: 2026,
      month: 1,
      setImageUrl,
      setErrorMessage,
    });

    // 年月が正しく指定されたか
    expect(mockEq).toHaveBeenCalledWith("year", 2026);
    expect(mockEq).toHaveBeenCalledWith("month", 1);

    // 署名付きURLの作成処理が正しく呼び出されたか
    expect(mockCreateSignedUrl).toHaveBeenCalledWith("test-image-url", 60);

    // 画像URLが正しく設定されたか
    expect(setImageUrl).toHaveBeenLastCalledWith("test-signed-url");

    // エラーメッセージが空か
    expect(setErrorMessage).toHaveBeenLastCalledWith("");
  });

  test("[異常系]DBからの画像URL取得に失敗した場合", async () => {
    // DB取得エラー
    mockSingle.mockResolvedValue({
      data: null,
      error: { message: "通信に失敗しました" },
    });

    const setImageUrl = vi.fn();
    const setErrorMessage = vi.fn();

    await imageDownload({
      year: 2026,
      month: 1,
      setImageUrl,
      setErrorMessage,
    });

    // 年月が正しく指定されたか
    expect(mockEq).toHaveBeenCalledWith("year", 2026);
    expect(mockEq).toHaveBeenCalledWith("month", 1);

    // DB取得失敗のためStorage処理は実行されない
    expect(mockCreateSignedUrl).not.toHaveBeenCalled();

    // 画像URLが設定されていない
    expect(setImageUrl).toHaveBeenLastCalledWith("");

    // DB取得エラーのメッセージ
    expect(setErrorMessage).toHaveBeenLastCalledWith(
      "画像が存在しません。(Does not exist in the table.)",
    );
  });

  test("[異常系]DBに画像URLが存在しない場合", async () => {
    // DB取得成功だが画像URLが空
    mockSingle.mockResolvedValue({
      data: { image_url: "" },
      error: null,
    });

    const setImageUrl = vi.fn();
    const setErrorMessage = vi.fn();

    await imageDownload({
      year: 2026,
      month: 1,
      setImageUrl,
      setErrorMessage,
    });

    // 年月が正しく指定されたか
    expect(mockEq).toHaveBeenCalledWith("year", 2026);
    expect(mockEq).toHaveBeenCalledWith("month", 1);

    // 画像URLがないためStorage処理は実行されない
    expect(mockCreateSignedUrl).not.toHaveBeenCalled();

    // 画像URLが設定されていない
    expect(setImageUrl).toHaveBeenLastCalledWith("");

    // 画像URLが存在しない場合のメッセージ
    expect(setErrorMessage).toHaveBeenLastCalledWith(
      "画像が存在しません。(No image URL in the table.)",
    );
  });

  test("[異常系]Storageからの署名付きURL取得に失敗した場合", async () => {
    // DB取得成功
    mockSingle.mockResolvedValue({
      data: { image_url: "test-image-url" },
      error: null,
    });

    // Storage取得エラー
    mockCreateSignedUrl.mockResolvedValue({
      data: null,
      error: { message: "通信に失敗しました" },
    });

    const setImageUrl = vi.fn();
    const setErrorMessage = vi.fn();

    await imageDownload({
      year: 2026,
      month: 1,
      setImageUrl,
      setErrorMessage,
    });

    // 年月が正しく指定されたか
    expect(mockEq).toHaveBeenCalledWith("year", 2026);
    expect(mockEq).toHaveBeenCalledWith("month", 1);

    // Storage処理は実行されたが、取得に失敗
    expect(mockCreateSignedUrl).toHaveBeenCalledWith("test-image-url", 60);

    // 画像URLが設定されていない
    expect(setImageUrl).toHaveBeenLastCalledWith("");

    // Storage取得エラーのメッセージ
    expect(setErrorMessage).toHaveBeenLastCalledWith(
      "画像が存在しません。(No images in storage.)",
    );
  });

  test("[異常系]Storageが空の署名付きURLを返した場合", async () => {
    // DB取得成功
    mockSingle.mockResolvedValue({
      data: { image_url: "test-image-url" },
      error: null,
    });

    // Storage取得成功だが署名付きURLが空
    mockCreateSignedUrl.mockResolvedValue({
      data: { signedUrl: "" },
      error: null,
    });

    const setImageUrl = vi.fn();
    const setErrorMessage = vi.fn();

    await imageDownload({
      year: 2026,
      month: 1,
      setImageUrl,
      setErrorMessage,
    });

    // 年月が正しく指定されたか
    expect(mockEq).toHaveBeenCalledWith("year", 2026);
    expect(mockEq).toHaveBeenCalledWith("month", 1);

    // Storage処理は実行された
    expect(mockCreateSignedUrl).toHaveBeenCalledWith("test-image-url", 60);

    // 画像URLが設定されていない
    expect(setImageUrl).toHaveBeenLastCalledWith("");

    // 空URLに対するエラー処理を確認
    expect(setErrorMessage).toHaveBeenLastCalledWith(
      "画像が存在しません。(No images in storage.)",
    );
  });
});
