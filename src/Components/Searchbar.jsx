import React, { use } from "react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Searchbar({ value = "" }) {
  const [q, setQ] = useState(value);
  const navigate = useNavigate();

    function onSubmit(e) {
    e.preventDefault();
    navigate(`/search?q=${encodeURIComponent(q.trim())}`);
    }
  return (
    <div>
      <form onSubmit={onSubmit} style={{ display: "flex", gap: 8 }}>
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search Tv shows"
          style={{ padding: 8, flex: 1 }}
        />
        <button type="submit"> Search</button>
      </form>
    </div>
  );
}
