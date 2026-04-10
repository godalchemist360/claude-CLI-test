import { render, screen } from "@testing-library/react";
import ProfileCard from "@/src/features/auth/components/ProfileCard";

/**
 * ProfileCard 元件測試。
 * 測試情境：正確顯示 email 與格式化建立時間、loading 狀態。
 */

// mock useAuth hook
const mockUseAuth = jest.fn();
jest.mock("@/src/features/auth/hooks/useAuth", () => ({
  useAuth: () => mockUseAuth(),
}));

describe("ProfileCard", () => {
  it("loading 狀態應顯示載入中文字", () => {
    mockUseAuth.mockReturnValue({
      user: null,
      isLoading: true,
      error: null,
    });

    render(<ProfileCard />);

    expect(screen.getByText("系統載入中，請稍候...")).toBeInTheDocument();
  });

  it("應正確顯示使用者 email", () => {
    mockUseAuth.mockReturnValue({
      user: {
        email: "alice@example.com",
        createdAt: "2026-04-09T08:36:37.413523Z",
      },
      isLoading: false,
      error: null,
    });

    render(<ProfileCard />);

    expect(screen.getByText("alice@example.com")).toBeInTheDocument();
  });

  it("應以繁體中文友善格式顯示建立時間", () => {
    mockUseAuth.mockReturnValue({
      user: {
        email: "alice@example.com",
        createdAt: "2026-04-09T08:36:37.413523Z",
      },
      isLoading: false,
      error: null,
    });

    render(<ProfileCard />);

    // 應顯示格式化的日期（例如 2026/04/09）
    expect(screen.getByText(/2026/)).toBeInTheDocument();
  });

  it("未登入時不應顯示使用者資料", () => {
    mockUseAuth.mockReturnValue({
      user: null,
      isLoading: false,
      error: null,
    });

    render(<ProfileCard />);

    expect(
      screen.queryByText("alice@example.com")
    ).not.toBeInTheDocument();
  });
});
