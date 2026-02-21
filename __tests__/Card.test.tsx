import { render, screen } from "@testing-library/react";

import Card from "@components/ui/Card";

describe("Card", () => {
  it("renders children", () => {
    render(
      <Card>
        <div>Hola</div>
      </Card>,
    );

    expect(screen.getByText("Hola")).toBeInTheDocument();
  });
});
