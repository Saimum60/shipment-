import { Routes, Route, createBrowserRouter, RouterProvider } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Layout from "./pages/Layout";

function App() {

  let router=createBrowserRouter([{
    path:'/',
    element:<Layout/>,
    children:
   [
     {
       path: '/',
       element: <Dashboard/>,
    },
   ]
  }])
  return (
    <RouterProvider router={router}/>
  );
}

export default App;