import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import LoginForm from "@/src/features/auth/components/LoginForm";

/**
 * LoginForm 元件測試。
 * 測試情境：表單呈現、驗證訊息顯示、提交行為。
 */

// mock useRouter
jest.mock("next/navigation", () => ({
  useRouter: () => ({
    push: jest.fn(),
    replace: jest.fn(),
    refresh: jest.fn(),
  }),
}));

// mock fetch 避免實際 API 呼叫
const mockFetch = jest.fn();
global.fetch = mockFetch;

beforeEach(() => {
  mockFetch.mockReset();
  // 預設回傳登入成功
  mockFetch.mockResolvedValue({
    ok: true,
    status: 200,
    json: async () => ({
      email: "user@example.com",
      createdAt: "2026-01-01T00:00:00Z",
    }),
  });
});

describe("LoginForm", () => {
  it("應呈現 email 與密碼輸入框及登入按鈕", () => {
    render(<LoginForm />);

    expect(screen.getByLabelText("電子郵件地址")).toBeInTheDocument();
    expect(screen.getByLabelText("帳戶密碼")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "安全登入" })
    ).toBeInTheDocument();
  });

  it("空白提交應顯示驗證錯誤訊息", async () => {
    const user = userEvent.setup();
    render(<LoginForm />);

    await user.click(screen.getByRole("button", { name: "安全登入" }));

    await waitFor(() => {
      expect(screen.getByText("請輸入您的電子郵件地址")).toBeInTheDocument();
      expect(screen.getByText("請輸入您的帳戶密碼")).toBeInTheDocument();
    });

    // 驗證失敗時不應呼叫 API
    expect(mockFetch).not.toHaveBeenCalled();
  });

  it("格式錯誤的 email 應顯示格式驗證訊息", async () => {
    const user = userEvent.setup();
    render(<LoginForm />);

    await user.type(screen.getByLabelText("電子郵件地址"), "bad-email");
    await user.type(screen.getByLabelText("帳戶密碼"), "somepassword");
    await user.click(screen.getByRole("button", { name: "安全登入" }));

    await waitFor(() => {
      expect(screen.getByText("請輸入有效的電子郵件地址")).toBeInTheDocument();
    });

    expect(mockFetch).not.toHaveBeenCalled();
  });

  it("提交時登入按鈕應顯示載入狀態", async () => {
    // 讓 fetch 持續 pending 以觀察載入狀態
    mockFetch.mockImplementation(
      () => new Promise(() => {})
    );

    const user = userEvent.setup();
    render(<LoginForm />);

    await user.type(screen.getByLabelText("電子郵件地址"), "user@example.com");
    await user.type(screen.getByLabelText("帳戶密碼"), "P@ssw0rd123");
    await user.click(screen.getByRole("button", { name: "安全登入" }));

    await waitFor(() => {
      expect(screen.getByRole("button")).toBeDisabled();
      expect(screen.getByText("驗證中，請稍候...")).toBeInTheDocument();
    });
  });
});
