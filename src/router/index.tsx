import {
  RouterProvider,
  createRouter,
  createRoute,
  createRootRoute,
} from "@tanstack/react-router";
import ProductsPage from "../pages/ProductsPage";
import CartPage from "../pages/CartPage";
import { Outlet } from "@tanstack/react-router";
import { Navbar } from "../components/navigations/Navbar";

const rootRoute = createRootRoute({
  component: () => (
    <div>
      <Navbar />
      <Outlet />
    </div>
  ),
});

const productsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: ProductsPage,
});

const cartRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/cart",
  component: CartPage,
});

const routeTree = rootRoute.addChildren([productsRoute, cartRoute]);
const router = createRouter({ routeTree });

export default function AppRouter() {
  return <RouterProvider router={router} />;
}
