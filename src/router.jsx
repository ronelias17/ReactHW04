import React from 'react'
import { createBrowserRouter } from 'react-router-dom'
import Layout from './Components/Layout'
import About from './Components/About'
import Home from './Components/Home'
import Characters from './Components/Characters';
import CharacterDetails from './Components/CharacterDetails'
import NotFound from './Components/NotFound'


const router = createBrowserRouter([
{
    path: "/",
    element: <Layout/>,
    children: [
        {
        index: true,
        element:<Home/>
        },
        {
        path: "about",
        element: <About/>
        },
        {
        path: "characters",
        element: <Characters />
        },
        {
        path:"characters/:id",
        element: <CharacterDetails />
        },
        {
            path:"*",
            element:<NotFound/>
        }
    ]
}])

export default router;

