import { render, screen, within } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router";
import routes from "../src/routes";
import userEvent from "@testing-library/user-event";
import { expect, vi } from "vitest";

const router = createMemoryRouter(routes, { initialEntries: ["/shop"] });

describe("Shop", () => {
  afterEach(() => {
    localStorage.clear();
    vi.restoreAllMocks();
  });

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
    const user = userEvent.setup();
    render(<RouterProvider router={router} />);

    const product = (await screen.findAllByRole("listitem"))[2];
    const productTitle = within(product).queryByRole("heading").textContent;

    await user.click(product);

    const article = screen.queryByRole("article", {
      name: /Product Details/,
    });
    expect(within(article).queryByRole("heading")).toHaveTextContent(
      productTitle
    );
  });
  it("details renders component to set quantity", async () => {
    render(<RouterProvider router={router} />);

    const article = await screen.findByRole("article", {
      name: /Product Details/,
    });

    const spinbutton = within(article).queryByRole("spinbutton");

    expect(spinbutton).toBeInTheDocument();
    expect(spinbutton).toHaveAttribute("min");
  });
  it("details renders buttons to add to cart/buy now", async () => {
    render(<RouterProvider router={router} />);

    const article = await screen.findByRole("article", {
      name: /Product Details/,
    });

    expect(
      within(article).queryByRole("button", { name: /Add to cart/ })
    ).toBeInTheDocument();
    expect(
      within(article).queryByRole("button", { name: /Buy now/ })
    ).toBeInTheDocument();
  });
  it("add to cart button adds product to cart", async () => {
    const user = userEvent.setup();
    render(<RouterProvider router={router} />);

    const quantityInput = await screen.findByRole("spinbutton");
    const addButton = screen.queryByRole("button", { name: "Add to cart" });
    const cart = screen.queryByRole("button", { name: "Open Cart" });
    const product = screen.queryByRole("article", {
      name: /Product Details/,
    });
    const productTitle = within(product).queryByRole("heading").textContent;

    await user.type(quantityInput, "2");
    await user.click(addButton);
    await user.click(cart);

    const modal = (
      await screen.findByRole("heading", { name: "Products in Cart" })
    ).parentElement;

    expect(
      within(modal).queryByRole("heading", {
        name: productTitle,
      })
    ).toBeInTheDocument();
    expect(within(modal).queryByText("Qt: 2")).toBeInTheDocument();
  });
});
