import { createBrowserRouter } from "react-router";
import Root from "./components/layout/Root";
import Home from "./pages/Home";
import Sobre from "./pages/Sobre";
import Expertise from "./pages/Expertise";
import Cases from "./pages/Cases";
import Servicos from "./pages/Servicos";
import Infraestrutura from "./pages/Infraestrutura";
import Publicacoes from "./pages/Publicacoes";
import Noticias from "./pages/Noticias";
import Parceiros from "./pages/Parceiros";
import Contato from "./pages/Contato";
import OiloGas from "./pages/OiloGas";
import ProjetoForm from "./pages/ProjetoForm";
import ComoTrabalhamos from "./pages/ComoTrabalhamos";
import Blog from "./pages/Blog";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Home },
      { path: "sobre", Component: Sobre },
      { path: "expertise", Component: Expertise },
      { path: "cases", Component: Cases },
      { path: "servicos", Component: Servicos },
      { path: "infraestrutura", Component: Infraestrutura },
      { path: "publicacoes", Component: Publicacoes },
      { path: "noticias", Component: Noticias },
      { path: "parceiros", Component: Parceiros },
      { path: "contato", Component: Contato },
      { path: "oleo-gas", Component: OiloGas },
      { path: "propor-projeto", Component: ProjetoForm },
      { path: "como-trabalhamos", Component: ComoTrabalhamos },
      { path: "blog", Component: Blog },
    ],
  },
]);
