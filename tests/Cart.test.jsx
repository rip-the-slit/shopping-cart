import { render, screen, within } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router";
import routes from "../src/routes";
import userEvent from "@testing-library/user-event";
import { afterEach, expect, vi } from "vitest";

const router = createMemoryRouter(routes, { initialEntries: ["/cart"] });

let productList = [];

async function fillCart() {
  localStorage.clear();
  productList = [];
  const user = userEvent.setup();
  const router = createMemoryRouter(routes, { initialEntries: ["/shop"] });
  render(<RouterProvider router={router} />);

  const cart = screen.queryByRole("button", { name: "Open Cart" });
  const products = await screen.findAllByRole("listitem");
  for (let i = 0; i < 3; i++) {
    await user.click(products[i]);
    const quantityInput = screen.queryByRole("spinbutton");
    const addButton = screen.queryByRole("button", { name: "Add to cart" });
    const product = screen.queryByRole("article", {
      name: /Product Details/,
    });
    const productTitle = within(product).queryByRole("heading").textContent;
    const productPrice =
      within(product).queryAllByRole("paragraph")[1].textContent;

    await user.type(quantityInput, "2");
    await user.click(addButton);

    productList.push({
      title: productTitle,
      price: productPrice.replace(/\$/g, ""),
      quantity: i === 2 ? 4 : 2,
    });
  }

  await user.click(cart);

  const modal = (
    await screen.findByRole("heading", { name: "Products in Cart" })
  ).parentElement;
  const button = within(modal).getByRole("button", { name: "Buy now" });
  await user.click(button);

  return { user, modal };
}

describe("Cart page", () => {
  it("renders empty cart", async () => {
    render(<RouterProvider router={router} />);

    expect(await screen.findByText("Your cart is empty")).toBeInTheDocument();
  });
  it("renders cart with products", async () => {
    await fillCart();

    const cartList = await screen.findByRole("list", {
      name: "Cart Product Listing",
    });
    expect(cartList).toBeInTheDocument();

    expect(within(cartList).queryAllByRole("listitem")).toHaveLength(3);
  });
  it("renders order breakdown", async () => {
    const { user } = await fillCart();

    const orderBreakdown = await screen.findByRole("article");
    expect(orderBreakdown).toBeInTheDocument();
    expect(
      within(orderBreakdown).queryByRole("heading", { name: "Order Breakdown" })
    ).toBeInTheDocument();
    const list = within(orderBreakdown).queryByRole("list");
    expect(list).toBeInTheDocument();

    let total = 0;
    for (let i = 0; i < productList.length; i++) {
      productList[i]["total"] = +productList[i].price * productList[i].quantity;
      total += productList[i].total;
      expect(
        within(list).getByText(productList[i].title.trim(), { exact: false })
      ).toBeInTheDocument();
      expect(
        within(list).getByText(productList[i].total, { exact: false })
      ).toBeInTheDocument();
    }
    expect(
      within(orderBreakdown).getByText(total.toFixed(2), { exact: false })
    ).toBeInTheDocument();

    const checkoutButton = within(orderBreakdown).getByRole("button", {
      name: "Checkout",
    });

    await user.click(checkoutButton);

    const modal = (
      await screen.findByRole("heading", { name: "Products in Cart" })
    ).parentElement;
    expect(
      await within(modal).findByText("There's nothing here...")
    ).toBeInTheDocument();
  });
  it("renders input to modify quantity", async () => {
    const {user} = await fillCart()

    const quantityInput = (await screen.findAllByRole("spinbutton"))[0]
    expect(quantityInput).toHaveValue(2)

    await user.clear(quantityInput)
    await user.type(quantityInput, "4")

    expect(quantityInput).toHaveValue(4)
  })
});
