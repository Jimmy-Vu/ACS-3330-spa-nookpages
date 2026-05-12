import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useVillagerStore } from "../store/useVillagerStore";
import VillagerCard from "./VillagerCard";

const PAGE_SIZE = 12;

interface Villager {
  id: string;
  name: string;
  image_url: string;
  species: string;
}

export default function VillagerList() {
  const [page, setPage] = useState(0);
  const [category, setCategory] = useState('All');

  const { data, isLoading, error } = useQuery<Villager[]>({
    queryKey: ['villagers'],
    queryFn: async () => {
      const res = await fetch('https://api.nookipedia.com/villagers', {
        headers: {
          'X-API-Key': import.meta.env.VITE_NOOKIPEDIA_API_KEY,
          'Accept-Version': '2.0.0',
        },
      });

      if (!res.ok) throw new Error(`API error: ${res.status}`);

      return res.json();
    }
  })

  const { favorites, addFavorite, removeFavorite } = useVillagerStore();

  if (isLoading) return <p>Loading...</p>
  if (error) return <p>Error: {error.message}</p>
  if (!data) return <p>No data found.</p>

  const categories = ['All', ...new Set(data.map(villager => villager.species))].sort();
  const filteredData = category === 'All'
    ? data
    : data.filter(villager => villager.species === category);
  const totalPages = Math.ceil(filteredData.length / PAGE_SIZE);
  const pageData = filteredData.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE);

  return (
    <div className="px-4">
      <div className="flex items-center gap-2 mb-4">
        <label htmlFor="category" className="text-sm font-medium">
          Category:
        </label>
        <select
          id="category"
          value={category}
          onChange={(event) => {
            setCategory(event.target.value);
            setPage(0);
          }}
          className="px-3 py-1 border rounded"
        >
          {categories.map(categoryName => (
            <option key={categoryName} value={categoryName}>
              {categoryName}
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-3 gap-3">
        {pageData.map((villager, index) => {
          const key = villager.id !== "" ? villager.id : villager.name;
          const isFavorited = favorites.includes(key);

          return (
            <VillagerCard
              key={key}
              name={villager.name}
              id={villager.id}
              imageUrl={villager.image_url}
              isFavorited={isFavorited}
              onToggleFavorite={() => isFavorited ? removeFavorite(key) : addFavorite(key)}
              index={index}
            />
          );
        })}
      </div>

      <div className="flex items-center justify-center gap-4 mt-6 mb-6">
        <button
          onClick={() => setPage(p => p - 1)}
          disabled={page === 0}
          className="px-3 py-1 border rounded cursor-pointer disabled:cursor-not-allowed disabled:opacity-40"
        >
          ← Prev
        </button>
        <span className="text-sm text-gray-600">
          Page {page + 1} of {totalPages}
        </span>
        <button
          onClick={() => setPage(p => p + 1)}
          disabled={page === totalPages - 1}
          className="px-3 py-1 border rounded cursor-pointer disabled:cursor-not-allowed disabled:opacity-40"
        >
          Next →
        </button>
      </div>
    </div>
  )
}
