import { render, screen } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router";
import routes from "../src/routes";
import userEvent from "@testing-library/user-event";

const router = createMemoryRouter(routes);

describe("Homepage", () => {
  it("renders heading", async () => {
    render(<RouterProvider router={router} />);

    expect(
      await screen.findByRole("heading", { name: "Find Everything You Need" })
    ).toBeInTheDocument();
  });
  it("renders link to redirect to shop", async () => {
    render(<RouterProvider router={router} />);

    expect(
      await screen.findByRole("link", { name: /Shop Now/ })
    ).toBeInTheDocument();
  });
});
