import { createBrowserRouter } from "react-router";
import Homelayout from "../Layouts/Homelayout";
 const router = createBrowserRouter([
  {
    path: "/",
   Component:Homelayout
  },
  {
    path: "/auth",
    element: <div>Authentication layout</div>,
  },
  {
    path: "/news",
    element: <div>news layout</div>,
  },
  {
    path: "/*",
    element: <div>error404</div>,
  },
]);
export default router