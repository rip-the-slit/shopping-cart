import { render, screen, within } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router";
import routes from "../src/routes";
import userEvent from "@testing-library/user-event";
import { expect, vi } from "vitest";

const router = createMemoryRouter(routes, { initialEntries: ["/cart"] });

describe("Cart page", () => {
  it("renders empty cart", async () => {
    render(<RouterProvider router={router} />);

    expect(await screen.findByText("Your cart is empty")).toBeInTheDocument();
  });
  it("renders cart with products", async () => {
    const user = userEvent.setup();
    const router = createMemoryRouter(routes, { initialEntries: ["/shop"] });
    render(<RouterProvider router={router} />);

    const cart = screen.queryByRole("button", { name: "Open Cart" });
    const products = await screen.findAllByRole("listitem");
    const productTitles = [];
    for (let i = 0; i < 3; i++) {
      await user.click(products[i]);
      const quantityInput = screen.queryByRole("spinbutton");
      const addButton = screen.queryByRole("button", { name: "Add to cart" });
      const product = screen.queryByRole("article", {
        name: /Product Details/,
      });
      const productTitle = within(product).queryByRole("heading").textContent;

      await user.type(quantityInput, "2");
      await user.click(addButton);

      productTitles.push(productTitle);
    }

    await user.click(cart);
    await user.click(screen.queryAllByRole("button", { name: "Buy now" })[0]);

    const cartList = await screen.findByRole("list", {
      name: "Cart Product Listing",
    });
    expect(cartList).toBeInTheDocument();

    expect(within(cartList).queryAllByRole("listitem")).toHaveLength(3);
  });
});
