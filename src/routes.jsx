import Home from "./routes/home/Home";
import App, { rootLoader } from "./routes/root/App";
import RootError from "./routes/root/Error";
import Shop from "./routes/shop/Shop";
import { addAction } from "./shared_components/ProductCard";

export default [
  {
    path: "/",
    element: <App />,
    errorElement: <RootError />,
    loader: rootLoader,
    children: [
      { index: true, element: <Home /> },
      { path: "/shop/:selectedId?", element: <Shop />, action: addAction },
    ],
  },
];
