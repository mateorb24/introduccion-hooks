import Contacto from "../layouts/Contacto";
import Home from "../layouts/Home";
import Login from "../layouts/Login";
import Servicios from "../layouts/Servicios";

export let routerApp = [
    {
        path: "/",
        element: <Login/>,
    },

    {
        path: "/servicios",
        element: <Servicios/>,
    },

    {
        path: "contacto",
        element: <Contacto/>,
    },

    {
        path: "home",
        element: <Home/>,
    },

    {
        path: "*",
        element: <h1>Error 404</h1>,
    },
];