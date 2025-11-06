import { useState } from "react";

export function FavoritesButton() {
  const [isFavorite, setIsFavorite] = useState(false);

  return (
    <button className="" onClick={() => setIsFavorite(!isFavorite)}>
      {isFavorite ? "🤍" : "❤️"}
    </button>
  );
}
