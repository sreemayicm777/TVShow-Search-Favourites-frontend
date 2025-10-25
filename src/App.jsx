import React from "react";
import { Route, Routes } from "react-router-dom";
import FavoritesPage from "./pages/FavoritesPage";
import SearchPage from "./pages/SearchPage";


 export default function App() {
 
  return (
     <Routes>
      <Route path='/' element={<FavoritesPage />}/>
      <Route path ='/search' element ={<SearchPage/>}/>
     </Routes>
      
  )
}

