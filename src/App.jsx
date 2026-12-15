import { createBrowserRouter, Navigate, RouterProvider } from "react-router-dom";
import Layout from "./components/layout/Layout";
import Home from "./pages/Home";
import NhsServices from "./pages/NhsServices";
import PrivateServices from "./pages/PrivateServices";
import CategoryPage from "./pages/CategoryPage";
import ServicePage from "./pages/ServicePage";
import TravelClinic from "./pages/TravelClinic";
import WeightLoss from "./pages/WeightLoss";
import { Nominate, Prescriptions, Repeat } from "./pages/Prescriptions";
import PatientPortal from "./pages/PatientPortal";
import AboutContact from "./pages/AboutContact";
import NotFound from "./pages/NotFound";

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/nhs-services", element: <NhsServices /> },
      { path: "/private-services", element: <PrivateServices /> },
      { path: "/private-services/:category", element: <CategoryPage /> },
      { path: "/services/:slug", element: <ServicePage /> },
      { path: "/travel-clinic", element: <TravelClinic /> },
      { path: "/weight-loss", element: <WeightLoss /> },
      { path: "/prescriptions", element: <Prescriptions /> },
      { path: "/prescriptions/nominate", element: <Nominate /> },
      { path: "/prescriptions/repeat", element: <Repeat /> },
      { path: "/patient-portal", element: <PatientPortal /> },
      { path: "/about-contact", element: <AboutContact /> },
      // Old URLs from the previous site
      { path: "/services", element: <Navigate to="/private-services" replace /> },
      { path: "/treatments", element: <Navigate to="/private-services" replace /> },
      { path: "/about", element: <Navigate to="/about-contact" replace /> },
      { path: "/contact", element: <Navigate to="/about-contact#message" replace /> },
      { path: "*", element: <NotFound /> },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
