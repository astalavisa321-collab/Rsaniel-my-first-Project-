"use client";

import { useState } from "react";

export default function FavoriteButton() {
  const [isFavorite, setIsFavorite] = useState(false);

  return (
    <button
      onClick={() => setIsFavorite(!isFavorite)}
      className="mt-4 rounded border px-4 py-2"
    >
      {isFavorite ? "Favorited" : "Add to favorites"}
    </button>
  );
}