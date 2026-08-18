import { render, screen, within } from "@testing-library/react";
import LandingPage from "@/app/page";

function renderPage() {
  render(<LandingPage />);
}

describe("Skillonomia landing narrative", () => {
  it("opens with the portable capability thesis", () => {
    renderPage();
    expect(
      screen.getByRole("heading", {
        level: 1,
        name: /what if everything your best agent learned could travel/i,
      }),
    ).toBeInTheDocument();
  });

  it("keeps the capability lifecycle in the canonical order", () => {
    renderPage();
    const lifecycle = screen.getByTestId("capability-lifecycle");
    const text = lifecycle.textContent ?? "";
    const stages = ["Capture", "Review", "Assign", "Observe", "Improve"];
    stages.reduce((previous, stage) => {
      const current = text.indexOf(stage);
      expect(current).toBeGreaterThan(previous);
      return current;
    }, -1);
  });

  it("renders a dark operational Owner Console with distinct runtime facts", () => {
    renderPage();
    const consoleRegion = screen.getByRole("region", { name: /owner console/i });
    expect(consoleRegion).toHaveAttribute("data-theme", "dark-operational");
    expect(within(consoleRegion).getByText("Assigned")).toBeInTheDocument();
    expect(within(consoleRegion).getByText("Invoked")).toBeInTheDocument();
    expect(within(consoleRegion).getByText("Succeeded")).toBeInTheDocument();
    expect(within(consoleRegion).getByText("Unknown")).toBeInTheDocument();
  });

  it("labels future capability exchange as not shipped", () => {
    renderPage();
    expect(screen.getByText(/future — not shipped/i)).toBeInTheDocument();
  });

  it("provides a keyboard-reachable primary action", () => {
    renderPage();
    const action = screen.getByRole("link", { name: /enter the owner console/i });
    expect(action).toHaveAttribute("href", "#owner-console");
  });
});
