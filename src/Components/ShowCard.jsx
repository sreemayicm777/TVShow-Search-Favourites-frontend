import React from 'react'
import { useFavorites } from '../contexts/FavoritesContext';


function truncateHtml(html="", length =100) {
    const text = html.replace(/<[^>]+>/g, '');
    return text.length > length ? text.slice(0,length) + '...' : text;
}

function ShowCard({show}) {
    const { favourites, addFavoraite, removeFavourite } = useFavorites();
    const name = show?.name || "N/A";
    const genres = show?.genres?.length ? show.genres.join(", ") :"N/A";
    const summary = show?.summary ? truncateHtml(show.summary, 100) : "N/A";
    const imgUrl = show?.image?.medium || "https://via.placeholder.com/210x295?text=No+Image";

    const isFav = favourites.some(s => s.id === show.id);
  return (
    <div>
      <img
      src = { imgUrl}
      alt ={name}
      style={{width: 100, height: "auto",borderRadius: 3}} 
      />
      <div style={{ flex : 1}}>
        <h2 >{name}</h2>
        <p>{ genres}</p>
        <p>{ summary}</p>

        {!isFav ? (
            <button onClick={() => addFavoraite(show)}> Add to Favourites</button>

        ):(
            <button onClick={() => removeFavourite(show.id)}> Remove from Favourites</button>

        )}
      </div>

    </div>
  )
}

export default ShowCard
