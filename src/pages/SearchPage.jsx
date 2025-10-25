import React, { useState } from 'react'
import { useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import Searchbar from '../Components/Searchbar';
import ShowCard from '../Components/ShowCard';
import Favourites from '../Components/Favourites';
import { searchShows } from '../api/tvmaze';
function SearchPage() {
    const [params] = useSearchParams();
    const q = params .get("q") || "";
    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(false);
    const [selectedFav, setSelectedFav] = useState(null);

useEffect(() => {
   
        if(!q) {
            setResults([]);
            return;
        }
        let cancelled = false;

        async function fetchShows(){
            setLoading(true);
        
        try {
            const shows =await searchShows(q);
            console.log("API Data",q, shows);
            
            if(!cancelled) {
                setResults(shows);
            } }catch (error) {
                console.error('Search failed', error);
                if(!cancelled) setResults([]);
            }finally{

                if(!cancelled) setLoading(false);
            }
        }
        fetchShows();

        return () => {
            cancelled = true;
        };
    }, [q]);

  return (
    <div>
      <div style={{flex:1}}>
        <div> <Searchbar value={q}/></div>
        <h3>Search result { q ? `for "${q}"` : "" }</h3>
        {loading ? (
          <div>Loading...</div>
        ) : results.length === 0 ? (
            <div>{ q ? "No results found" : "Try searching"}</div>
        ) : (
            <div>
                {results.map(show => (
                    <ShowCard key= {show.id} show={show} />
                ))}
      </div>
  )
}
</div>
<Favourites onSelect={setSelectedFav}/>
    </div>
  )
}

export default SearchPage
