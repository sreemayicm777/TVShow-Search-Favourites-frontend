import React from 'react'
import { useFavorites } from '../contexts/FavoritesContext'
import Searchbar from '../Components/Searchbar';
import ShowCard from '../Components/ShowCard';

function FavoritesPage() {
    const { favourites } = useFavorites();
  return (
    <div>
      <h2> MY Favorites</h2>
      <div>
        <Searchbar/>
      </div>
      {favourites.length === 0 ? (
        <div>No favorite shows added yet.</div>
      ): (
        <div>
            <p>Total Favorites {favourites.length}</p>
            {favourites.map((show) =>(
                <ShowCard key={show.id} show={show}/>
            ))}
    </div>
  )
}
    </div>
  )
}

export default FavoritesPage
