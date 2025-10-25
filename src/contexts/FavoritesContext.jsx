
import React, { createContext,useContext,useEffect, useState } from 'react'

const FavoritesContext = createContext();

export function useFavorites() {
    return useContext(FavoritesContext)
}

const L_KEY = 'favourites';

export function FavoriteProvider({children}) {
    const [favourites, setFavourites] = useState([]);

    useEffect(()=>{
        try {
           const raw = localStorage.getItem(L_KEY);
           if(raw) setFavourites(JSON.parse(raw)); 
        } catch (error) {
            console.error('Failed to read Favourites',error);
        }
    },[favourites
    ])
    function addFavoraite(show) {
        if(favourites.some(s => s.id === show.id)) return;
        setFavourites(prev => [show, ...prev]);
}

function removeFavourite(showid) {
    setFavourites(prev => prev.filter(s => s.id !== showid));
}
const value = {
    favourites,
    addFavoraite,
    removeFavourite
}
    return (
        <FavoritesContext.Provider value={value}>
            {children}
        </FavoritesContext.Provider>
    )   
}