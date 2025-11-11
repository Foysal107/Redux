import { createBrowserRouter } from "react-router";
import Root from "../Pages/Root/Root";
import Home from "../Pages/Home/Home";
import { Counter } from "../Redux/features/counter/counter";


 export const router = createBrowserRouter([
  {
    path: "/",
    element: <Root></Root>
  },{
    path:"/home",
    element:<Home></Home>

  }
  ,
  {
    path:"/counter",
    element:<Counter></Counter>
  }
]);