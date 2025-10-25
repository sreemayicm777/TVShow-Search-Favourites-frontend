import React from "react";
import { useFavorites } from "../contexts/FavoritesContext";

function Favourites({ onSelect }) {
  const { favourites, removeFavourite } = useFavorites();
  return (
    <div>
      <h3>Favorites </h3>
        {favourites.length === 0 ? (
          <div style={{ color: "#666" }}>No Favourite shows</div>
        ) : (
          favourites.map((show) => (
            <div
              key={show.id}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                marginBottom: 8,
              }}
            >
              <img
                src={
                  show.image?.medium ||
                  "https://via.placeholder.com/40x56?text=No+Image"
                }
                alt={show.name}
                onClick={() => onSelect?.(show)}
                style={{
                  width: 40,
                  height: "auto",
                  borderRadius: 3,
                  cursor: "pointer",
                }}
              />
              <div style={{flex: 1}}>
                <div>{show.name}</div>
              </div>
              <button onClick={() => removeFavourite(show.id)}>Remove</button>
            </div>
          ))
        )}
     
    </div>
  );
}

export default Favourites;
