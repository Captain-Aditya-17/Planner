import { createBrowserRouter } from "react-router";
import Register from "./pages/Register.jsx";
import Login from "./pages/Login.jsx";
import Home from "./pages/Home.jsx";
import Wrapper from "./features/lib/Wrapper.jsx";
import StudyPlan from "./pages/StudyPlan.jsx";
import Welcome from "./pages/Welcome.jsx";

export const router = createBrowserRouter([
    {
        path: '/register',
        element: <Register />
    },
    {
        path: '/login',
        element: <Login />
    },
    {
        path: '/',
        element: <Wrapper><Welcome /></Wrapper>
    },
    {
        path: '/create',
        element: <Wrapper><Home /></Wrapper>
    },
    {
        path: "/plan",
        element: <StudyPlan />
    }
])