import React from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import Main from "./src/Main";
import BlogPage from "./src/Pages/BlogPage";
import Contacto from "./src/Pages/Contacto";
import CookiesPolicy from "./src/Pages/CookiesPolicy";
import PrivacyPolicy from "./src/Pages/PrivacyPolicy";
import GaleriaPage from "./src/Pages/GaleriaPage";
import AppReservas from "./src/Pages/AppReservas";
// import Servicios from "./src/components/servicios/Servicios";

import Layout from "./src/Layout";

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      {
        path: "/",
        element: <Main />,
      },
      {
        path: "blog",
        element: <BlogPage />,
      },
      {
        path: "contacto",
        element: <Contacto />
      },
      {
        path: "cookies",
        element: <CookiesPolicy />
      },
      {
        path: "privacy",
        element: <PrivacyPolicy />
      },
      {
        path: "proyectos",
        element: <GaleriaPage />
      },
      {
        path: "reservas",
        element: <AppReservas />
      }
    ]
  }
]);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);
