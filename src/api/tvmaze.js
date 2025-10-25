import axios from "axios";

 const api = axios.create({
    baseURL: 'https://api.tvmaze.com',
    timeout: 10000,
});

export async function searchShows(query) {
    if(!query) return [];
    const res = await api.get('/search/shows', { params: { q:query }
        
    });
        console.log("APi", res.data);

    return res.data.map(item => item.show);
}
export default api;