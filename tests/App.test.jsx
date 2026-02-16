import { render, screen, within } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router";
import routes from "../src/routes";
import userEvent from "@testing-library/user-event";
import { afterEach, expect } from "vitest";

const router = createMemoryRouter(routes);

describe("Navbar", () => {
  afterEach(() => {
    localStorage.clear();
    vi.restoreAllMocks();
  });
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
      await screen.findByRole("link", { name: "Cart" })
    ).toBeInTheDocument();
  });
  it("renders cart icon next to link", async () => {
    render(<RouterProvider router={router} />);

    expect(
      await screen.findByRole("img", { name: "Cart Icon" })
    ).toBeInTheDocument();
  });
  it("cart button opens modal", async () => {
    const user = userEvent.setup();
    render(<RouterProvider router={router} />);

    const cart = await screen.findByRole("button", { name: "Open Cart" });

    await user.click(cart);

    expect(
      await screen.findByRole("heading", { name: "Products in Cart" })
    ).toBeInTheDocument();
  });
  it("renders error page on none existing page", async () => {
    const router = createMemoryRouter(routes, {
      initialEntries: ["/out-of-bounds"],
    });
    render(<RouterProvider router={router} />);

    expect(
      await screen.findByRole("link", { name: "Home" })
    ).toBeInTheDocument();
  });
  it("cart modal renders button to remove product from cart", async () => {
    const user = userEvent.setup();

    const router = createMemoryRouter(routes, {initialEntries: ["/shop"]});
    render(<RouterProvider router={router} />);

    const details = await screen.findByRole("article", {name: "Product Details"})
    const quantityInput = within(details).queryByRole("spinbutton")
    const addButton = within(details).queryByRole("button", {name: /Add to cart/})
    const cart = screen.queryByRole("button", {name: /Open Cart/})

    await user.type(quantityInput, "3")
    await user.click(addButton)
    await user.click(cart)

    const modal = (screen.queryByRole("heading", { name: "Products in Cart" })).parentElement
    const removeButton = screen.queryByRole("button", {name: /Remove Product/})

    expect(within(modal).queryByRole("list")).toContainElement(removeButton)

    await user.click(removeButton)

    expect(await within(modal).findByText("There's nothing here...")).toBeInTheDocument()
  });
  it("cart adds product quantity correctly", async () => {
    const user = userEvent.setup();

    const router = createMemoryRouter(routes, {initialEntries: ["/shop"]});
    render(<RouterProvider router={router} />);

    const details = await screen.findByRole("article", {name: "Product Details"})
    const quantityInput = within(details).queryByRole("spinbutton")
    const addButton = within(details).queryByRole("button", {name: /Add to cart/})
    const cart = screen.queryByRole("button", {name: /Open Cart/})

    await user.type(quantityInput, "3")
    await user.click(addButton)
    await user.click(cart)

    const modal = (screen.queryByRole("heading", { name: "Products in Cart" })).parentElement
    
    expect(within(modal).queryByText(/3/)).toBeInTheDocument()

    await user.type(quantityInput, "3")
    await user.click(addButton)
    await user.click(cart)

    expect(within(modal).queryByText(/6/)).toBeInTheDocument()
  });
  it("cart modal renders button to go to cart page", async () => {
    const user = userEvent.setup();
    const router = createMemoryRouter(routes, {initialEntries: ["/shop"]});
    render(<RouterProvider router={router} />);

    const cart = screen.queryByRole("button", {name: /Open Cart/})
    await user.click(cart)

    const modal = (await screen.findByRole("heading", { name: "Products in Cart" })).parentElement
    
    expect(within(modal).queryByRole("button", {name: "Buy now"})).not.toBeInTheDocument()

    const details = await screen.findByRole("article", {name: "Product Details"})
    const quantityInput = within(details).queryByRole("spinbutton")
    const addButton = within(details).queryByRole("button", {name: /Add to cart/})

    await user.type(quantityInput, "3")
    await user.click(addButton)
    await user.click(cart)

    expect(within(modal).queryByRole("button", {name: "Buy now"})).toBeInTheDocument()
  })
  it("cart button renders indicator of amount of product in cart", async () => {
    const user = userEvent.setup();
    const router = createMemoryRouter(routes, {initialEntries: ["/shop"]});
    render(<RouterProvider router={router} />);

    const cart = await screen.findByRole("button", {name: /Open Cart/})
    const cartBadge = within(cart).getByRole("paragraph")

    expect(cartBadge.textContent).toBe("0")

    const details = await screen.findByRole("article", {name: "Product Details"})
    const quantityInput = within(details).queryByRole("spinbutton")
    const addButton = within(details).queryByRole("button", {name: /Add to cart/})

    await user.type(quantityInput, "3")
    await user.click(addButton)

    expect(await within(cart).findByText("1")).toBeInTheDocument()
  })
});
