import React from "react";
import { Routes, Route } from "react-router-dom";
import HomePage from "../pages/Home";
import AddBuku from "../pages/Add";
import EditBuku from "../pages/Edit";

function AppRoutes() {
    return(
        <Routes>
            <Route path="/" element={<HomePage/>}/>
            <Route path="/add" element={<AddBuku/>}/>
            <Route path="/edit/:id" element={<EditBuku/>}/>
        </Routes>
    )
}

export default AppRoutes;