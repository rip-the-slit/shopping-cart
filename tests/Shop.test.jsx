import { render, screen, within } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router";
import routes from "../src/routes";
import userEvent from "@testing-library/user-event";

const router = createMemoryRouter(routes, { initialEntries: ["/shop"] });

describe("Shop", () => {
  it("renders product listing", async () => {
    render(<RouterProvider router={router} />);

    expect(
      await screen.findByRole("list", { name: /Product Listing/ })
    ).toBeInTheDocument();
  });
  it("loads product", async () => {
    render(<RouterProvider router={router} />);

    const list = await screen.findAllByRole("listitem");

    for (const item of list) {
      expect(within(item).queryByRole("img")).toBeInTheDocument();
      expect(within(item).queryByRole("heading")).toBeInTheDocument();
      expect(within(item).queryAllByRole("paragraph")).toHaveLength(2);
    }
  });
  it("renders product details section", async () => {
    render(<RouterProvider router={router} />);

    const article = await screen.findByRole("article", {
      name: /Product Details/,
    });

    expect(article).toBeInTheDocument();
    expect(within(article).queryByRole("img")).toBeInTheDocument();
    expect(within(article).queryByRole("heading")).toBeInTheDocument();
    expect(within(article).queryAllByRole("paragraph")).toHaveLength(2);
  });
  it("clicking product shows its details", async () => {
    const user = userEvent.setup()
    render(<RouterProvider router={router} />);

    const product = (await screen.findAllByRole("listitem"))[2];
    const productTitle = (within(product).queryByRole("heading")).textContent

    await user.click(product)

    const article = screen.queryByRole("article", {
      name: /Product Details/,
    });
    expect(within(article).queryByRole("heading")).toHaveTextContent(productTitle)
  })
});
