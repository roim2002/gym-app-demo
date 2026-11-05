import { ChakraProvider, defaultSystem } from "@chakra-ui/react";
import { BrowserRouter } from "react-router-dom";
import { beforeEach, describe, expect, test, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import { Notepad } from "../pages/Notepad";

describe("Notepad", () => {
  // 各テストの前にモックを初期化
  beforeEach(() => {
    localStorage.clear();
  });
  test("[正常系]localstorageに保存した文字が表示される", async () => {
    localStorage.setItem("sessionData", "保存したメモ");

    render(
      <ChakraProvider value={defaultSystem}>
        <BrowserRouter>
          <Notepad />
        </BrowserRouter>
      </ChakraProvider>,
    );
    expect(await screen.findByDisplayValue("保存したメモ")).toBeInTheDocument();
  });
});
