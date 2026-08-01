import { createBrowserRouter } from "react-router";
import { Root } from "./Root";
import { HomePage } from "./pages/HomePage";
import { AboutPage } from "./pages/AboutPage";
import { ServicesPage } from "./pages/ServicesPage";
import { ProjectsPage } from "./pages/ProjectsPage";
import { ExpertisePage } from "./pages/ExpertisePage";
import { ProductsPage } from "./pages/ProductsPage";
import { ContactPage } from "./pages/ContactPage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true,          Component: HomePage },
      { path: "about",        Component: AboutPage },
      { path: "services",     Component: ServicesPage },
      { path: "projects",     Component: ProjectsPage },
      { path: "expertise",    Component: ExpertisePage },
      { path: "products",     Component: ProductsPage },
      { path: "contact",      Component: ContactPage },
    ],
  },
]);
