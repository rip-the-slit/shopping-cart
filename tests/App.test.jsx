import { render, screen } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router";
import routes from "../src/routes";
import userEvent from "@testing-library/user-event";

const router = createMemoryRouter(routes);

describe("Navbar", () => {
  it("renders navbar", async () => {
    render(<RouterProvider router={router} />);

    expect(await screen.findByRole("navigation")).toBeInTheDocument();
  });
  it("renders links", async () => {
    render(<RouterProvider router={router} />);

    expect(
      await screen.findByRole("link", { name: "Home" })
    ).toBeInTheDocument();
    expect(
      await screen.findByRole("link", { name: "Shop" })
    ).toBeInTheDocument();
    expect(
      await screen.findByRole("link", { name: "Cart"})
    ).toBeInTheDocument();
  });
  it("renders cart icon next to link", async () => {
    render(<RouterProvider router={router} />);

    expect(
      await screen.findByRole("img", { name: "Cart Icon" })
    ).toBeInTheDocument();
  })
  it("cart button opens modal", async () => {
    const user = userEvent.setup()
    render(<RouterProvider router={router} />);

    const cart = await screen.findByRole("button", { name: "Open Cart" })

    await user.click(cart)

    expect(
      await screen.findByRole("heading", { name: "Products in Cart" })
    ).toBeInTheDocument();
  })
  it("renders error page on none existing page", async () => {
    const router = createMemoryRouter(routes, {
      initialEntries: ["/out-of-bounds"],
    });
    render(<RouterProvider router={router} />);

    expect(
      await screen.findByRole("link", { name: "Home" })
    ).toBeInTheDocument();
  })
});