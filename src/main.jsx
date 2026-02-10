import React from "react";
import RactDOM, { createRoot } from "react-dom/client"
import { BrowserRouter,Routes,Route } from "react-router-dom";
import Profile from "./Profile";
import Sidebar from "./sidebar";
import "./main.css"
import App from "./app";



const root=createRoot(document.getElementById("root"));
root.render(
    <>
    <App />
    </>
)