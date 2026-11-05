import { beforeEach, describe, expect, test, vi } from "vitest";
import { imageUpload } from "../components/ImageUpload";
import { BrowserRouter } from "react-router-dom";
import { render, waitFor } from "@testing-library/react";
import { ChakraProvider, defaultSystem } from "@chakra-ui/react";
import { CampaignEddit } from "../pages/CampaignEddit";

// Supabaseのモック
// vi.hoistedを使うことで、モック関数をテストの外側で定義し、テスト内で使用できるようにする
const { mockGetUser, mockUploadImage, mockUpsert, mockCheckAdmin } = vi.hoisted(
  () => ({
    mockGetUser: vi.fn(),
    mockUploadImage: vi.fn(),
    mockUpsert: vi.fn(),
    mockCheckAdmin: vi.fn(),
  }),
);

// Supabaseをモック化
vi.mock("../utils/supabase", () => ({
  default: {
    auth: {
      getUser: mockGetUser,
    },

    // Storage操作
    storage: {
      from: vi.fn(() => ({
        upload: mockUploadImage,
      })),
    },

    // 画像URLのDB登録処理および管理者チェックのモック
    from: vi.fn(() => ({
      upsert: mockUpsert,
      select: vi.fn(() => ({
        eq: vi.fn(() => ({
          single: mockCheckAdmin,
        })),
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

describe("CampaignEdit", () => {
  // 各テストの前にモックを初期化
  beforeEach(() => {
    vi.resetAllMocks();
  });

  test("[正常系]画像が正常に登録できる", async () => {
    // ログイン済みユーザーを用意
    mockGetUser.mockResolvedValue({
      data: { user: { id: "test-user" } },
      error: null,
    });

    // Storageに画像をアップロードするモックを設定
    mockUploadImage.mockResolvedValue({
      error: null,
    });

    // DBに画像URLを登録するモックを設定
    mockUpsert.mockResolvedValue({ count: 1, error: null });

    // ReactのsetStateの代わり
    const image = new File(["dummy content"], "test-image.png", {
      type: "image/png",
    });
    const setMessage = vi.fn();

    // テスト対象の関数を実行
    await imageUpload({
      year: 2026,
      month: 1,
      image,
      setMessage,
    });

    // Storageへのアップロード処理が呼ばれたか
    expect(mockUploadImage).toHaveBeenCalled();

    // 指定した画像が、ユーザーID配下にアップロードされたか
    // 正規表現を使って、ユーザーIDの後に任意の文字列が続くことを確認
    expect(mockUploadImage).toHaveBeenCalledWith(
      expect.stringMatching(/^test-user\/.+$/),
      image,
    );

    // アップロード時に使われた保存パスをそのまま代入
    const filePath = mockUploadImage.mock.calls[0][0];

    // 画像URLが正しくDBに登録されたか
    expect(mockUpsert).toHaveBeenCalledWith(
      {
        year: 2026,
        month: 1,
        image_url: filePath,
      },
      { onConflict: "year,month", count: "exact" },
    );

    // エラーメッセージが空か
    expect(setMessage).toHaveBeenLastCalledWith(
      "画像のアップロードに成功しました",
    );
  });

  test("[異常系]年月が無く登録に失敗する", async () => {
    // ログイン済みユーザーを用意
    mockGetUser.mockResolvedValue({
      data: { user: { id: "test-user" } },
      error: null,
    });

    // Storageに画像をアップロードするモックを設定
    mockUploadImage.mockResolvedValue({
      error: null,
    });

    // DBに画像URLを登録するモックを設定
    mockUpsert.mockResolvedValue({ count: 1, error: null });

    // ReactのsetStateの代わり
    const image = new File(["dummy content"], "test-image.png", {
      type: "image/png",
    });
    const setMessage = vi.fn();

    // テスト対象の関数を実行。0は年月が無いことを意味する
    await imageUpload({
      year: 0,
      month: 0,
      image,
      setMessage,
    });

    // Storageへのアップロード処理が呼ばれたか
    expect(mockUploadImage).not.toHaveBeenCalled();

    // 画像URLが正しくDBに登録されなかったか
    expect(mockUpsert).not.toHaveBeenCalled();

    // エラーメッセージがあるか
    expect(setMessage).toHaveBeenLastCalledWith(
      "月、もしくは画像が選択されていません",
    );
  });

  test("[異常系]画像が無く登録に失敗する", async () => {
    // ログイン済みユーザーを用意
    mockGetUser.mockResolvedValue({
      data: { user: { id: "test-user" } },
      error: null,
    });

    // Storageに画像をアップロードするモックを設定
    mockUploadImage.mockResolvedValue({
      error: null,
    });

    // DBに画像URLを登録するモックを設定
    mockUpsert.mockResolvedValue({ count: 1, error: null });

    // ReactのsetStateの代わり
    const image = null; // 画像が無い場合
    const setMessage = vi.fn();

    // テスト対象の関数を実行。0は年月が無いことを意味する
    await imageUpload({
      year: 2026,
      month: 1,
      image,
      setMessage,
    });

    // Storageへのアップロード処理が呼ばれたか
    expect(mockUploadImage).not.toHaveBeenCalled();

    // 画像URLが正しくDBに登録されなかったか
    expect(mockUpsert).not.toHaveBeenCalled();

    // エラーメッセージがあるか
    expect(setMessage).toHaveBeenLastCalledWith(
      "月、もしくは画像が選択されていません",
    );
  });

  test("[異常系]ストレージに画像がアップロードできなかった場合失敗する", async () => {
    // ログイン済みユーザーを用意
    mockGetUser.mockResolvedValue({
      data: { user: { id: "test-user" } },
      error: null,
    });

    // Storageに画像をアップロードするモックを設定
    mockUploadImage.mockResolvedValue({
      error: { message: "通信に失敗しました" },
    });

    // DBに画像URLを登録するモックを設定
    mockUpsert.mockResolvedValue({ count: 1, error: null });

    // ReactのsetStateの代わり
    const image = new File(["dummy content"], "test-image.png", {
      type: "image/png",
    });
    const setMessage = vi.fn();

    // テスト対象の関数を実行
    await imageUpload({
      year: 2026,
      month: 1,
      image,
      setMessage,
    });

    // Storageへのアップロード処理が呼ばれたか
    expect(mockUploadImage).toHaveBeenCalled();

    // 画像URLが正しくDBに登録されなかったか
    expect(mockUpsert).not.toHaveBeenCalled();

    // エラーメッセージがあるか
    expect(setMessage).toHaveBeenLastCalledWith(
      "画像のアップロードに失敗しました。(The image could not be saved to storage.)",
    );
  });

  test("[異常系]画像URLが登録できなかった場合失敗する", async () => {
    // ログイン済みユーザーを用意
    mockGetUser.mockResolvedValue({
      data: { user: { id: "test-user" } },
      error: null,
    });

    // Storageに画像をアップロードするモックを設定
    mockUploadImage.mockResolvedValue({
      error: null,
    });

    // DBに画像URLを登録するモックを設定
    mockUpsert.mockResolvedValue({
      count: 1,
      error: { message: "データベースの更新に失敗しました" },
    });

    // ReactのsetStateの代わり
    const image = new File(["dummy content"], "test-image.png", {
      type: "image/png",
    });
    const setMessage = vi.fn();

    // テスト対象の関数を実行
    await imageUpload({
      year: 2026,
      month: 1,
      image,
      setMessage,
    });

    // Storageへのアップロード処理が呼ばれたか
    expect(mockUploadImage).toHaveBeenCalled();

    // 指定した画像が、ユーザーID配下にアップロードされたか
    // 正規表現を使って、ユーザーIDの後に任意の文字列が続くことを確認
    expect(mockUploadImage).toHaveBeenCalledWith(
      expect.stringMatching(/^test-user\/.+$/),
      image,
    );

    // 画像URLへのDB登録が失敗したか
    expect(mockUpsert).toHaveBeenCalled();

    // エラーメッセージがあるか
    expect(setMessage).toHaveBeenLastCalledWith(
      "画像のアップロードに失敗しました。(The image could not be registered in the table.)",
    );
  });

  test("[異常系]一般ユーザーがデータをアップロードしようとしたら失敗する", async () => {
    // ログイン済みユーザーを用意
    mockGetUser.mockResolvedValue({
      data: { user: { id: "" } },
      error: { message: "一般ユーザーはアクセスできません" },
    });

    // Storageに画像をアップロードするモックを設定
    mockUploadImage.mockResolvedValue({
      error: null,
    });

    // DBに画像URLを登録するモックを設定
    mockUpsert.mockResolvedValue({
      count: 1,
      error: null,
    });

    // ReactのsetStateの代わり
    const image = new File(["dummy content"], "test-image.png", {
      type: "image/png",
    });
    const setMessage = vi.fn();

    // テスト対象の関数を実行
    await imageUpload({
      year: 2026,
      month: 1,
      image,
      setMessage,
    });

    // Storageへのアップロード処理が呼ばれなかったか
    expect(mockUploadImage).not.toHaveBeenCalled();

    // 画像URLへのDB登録が呼ばれなかったか
    expect(mockUpsert).not.toHaveBeenCalled();

    // エラーメッセージがあるか
    expect(setMessage).toHaveBeenLastCalledWith("通信に失敗しました");
  });

  test("[異常系]一般ユーザーがアクセスした場合リダイレクトする", async () => {
    // ログイン済みユーザーを用意
    mockGetUser.mockResolvedValue({
      data: { user: { id: "" } },
      error: null,
    });

    // .single()に対応するモック
    mockCheckAdmin.mockResolvedValue({
      data: { is_admin: false },
      error: null,
    });

    render(
      <ChakraProvider value={defaultSystem}>
        <BrowserRouter>
          <CampaignEddit />
        </BrowserRouter>
      </ChakraProvider>,
    );
    // リダイレクトするか
    await waitFor(() => {
      expect(mockNavigate).toHaveBeenCalledWith("/login", {
        replace: true,
      });
    });
  });
});
