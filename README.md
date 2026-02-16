# Shopping Cart

This project is a mini e-commerce application built to simulate a realistic shopping experience. Users can browse a list of products, add items to their cart, and view a dynamic order breakdown on the cart page.

The primary goal of this project was to practice advanced React patterns, including client-side routing, integration testing, and strict property validation.

## Showcase
![Home](./screenshots/shopping-cart-home.png)
![Shop](./screenshots/shopping-cart-shop.png)
![Cart](./screenshots/shopping-cart-cart.png)

## Features

* **Product Browsing:** View a catalog of products fetched from an external API.
* **Cart Management:** Add items to the cart and view a real-time summary of the order.
* **Dynamic Routing:** Seamless navigation between the home, the shop and the shopping cart pages.
* **Robust Validation:** Data integrity ensured via Zod schemas.

## Technologies Used

* **React** & **React Router**
* **Styled Components** (for component-level styling)
* **React Testing Library (RTL)** & **Vitest/Jest**
* **Zod** (for prop and data validation)

## Learning Journey

This project was defined by deep dives into testing methodologies and data fetching strategies.

### Testing Strategy: Unit vs. Integration
I spent a significant amount of time initially planning a Test Driven Development (TDD) approach, specifically debating how to handle React Router logic. I struggled with deciding between strict Unit Testing and Integration Testing.

Ultimately, I opted for **Integration Testing**. I found that trying to make every component testable in isolation was consuming too much time without adding proportional value. Focusing on the "bigger picture"—ensuring the Router and components worked together correctly—was a much more effective use of time and provided me higher confidence in the app's development.

### Async Challenges in RTL
One of the biggest hurdles was making the tests mirror real application behavior. Due to the asynchronous nature of user events and React's lifecycle updates, my initial tests were flaky.

I solved this by thoroughly implementing **`await`** patterns in my tests. Ensuring that the test suite waited for UI updates and state changes before making assertions was key to solving the async timing issues.

### Data Fetching & Architecture
For the backend data, I utilized the [Fake Store API](https://fakestoreapi.com/).

While designing the data fetching layer with custom hooks, I noticed the API's simplicity—it allows fetching all products with all their associated data in a single call. Given the small size of the dataset, I decided to implement a **single request on initial load**. This approach eliminated the need for waterfalling requests (fetching a list, then fetching details), as the initial payload contained everything required for the session.

## Getting Started

To get a local copy up and running, follow these simple steps.

### Prerequisites

* npm
    ```sh
    npm install npm@latest -g
    ```

### Installation

1.  Clone the repo
    ```sh
    git clone [https://github.com/your_username/shopping-cart.git](https://github.com/your_username/shopping-cart.git)
    ```
2.  Install NPM packages
    ```sh
    npm install
    ```
3.  Run the development server
    ```sh
    npm run dev
    ```
4.  Run the tests
    ```sh
    npm test
    ```