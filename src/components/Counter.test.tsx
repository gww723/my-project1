import { describe, it, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { Counter } from "./Counter";

describe("Counter 组件", () => {
  it("初始 count 为 0", () => {
    render(<Counter />);
    expect(screen.getByTestId("count")).toHaveTextContent("Count: 0");
  });

  it("点击按钮后 count 变成 1", () => {
    render(<Counter />);
    fireEvent.click(screen.getByText("+1"));
    expect(screen.getByTestId("count")).toHaveTextContent("Count: 1");
  });
});
