import Home from "./routes/home/Home";
import App from "./routes/root/App";
import RootError from "./routes/root/Error";

export default [
  {
    path: "/",
    element: <App />,
    errorElement: <RootError />,
    children: [{ index: true, element: <Home /> }],
  },
];
