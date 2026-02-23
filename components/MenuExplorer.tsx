"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { menuCategories, menuItems } from "@/data/menu";

const allCategory = "All";

export function MenuExplorer() {
  const [activeCategory, setActiveCategory] = useState<string>(allCategory);
  const [query, setQuery] = useState("");

  const filteredItems = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return menuItems.filter((item) => {
      const inCategory = activeCategory === allCategory || item.category === activeCategory;
      const searchable = [item.name, item.description, item.tags.join(" ")].join(" ").toLowerCase();
      const inSearch = normalized.length === 0 || searchable.includes(normalized);
      return inCategory && inSearch;
    });
  }, [activeCategory, query]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-2">
          {[allCategory, ...menuCategories].map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                activeCategory === category
                  ? "bg-moss-500 text-white"
                  : "border border-stone-300 bg-white text-stone-700 hover:border-stone-400"
              }`}
              aria-pressed={activeCategory === category}
            >
              {category}
            </button>
          ))}
        </div>
        <label className="flex w-full max-w-sm items-center rounded-full border border-stone-300 bg-white px-4 py-2 text-sm md:w-80">
          <span className="sr-only">Tìm món</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Tìm món bạn muốn..."
            className="w-full border-none bg-transparent text-stone-800 placeholder:text-stone-400 focus:outline-none"
          />
        </label>
      </div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filteredItems.map((item) => (
          <article key={item.id} className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-soft">
            <Image
              src={item.image ?? "/images/drinks/drink-01.svg"}
              alt={item.name}
              width={520}
              height={320}
              className="h-40 w-full object-cover"
              loading="lazy"
            />
            <div className="space-y-3 p-5">
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-base font-semibold text-stone-900">{item.name}</h3>
                <p className="text-sm font-semibold text-moss-600">{item.price.toLocaleString("vi-VN")}đ</p>
              </div>
              <p className="text-sm leading-relaxed text-stone-600">{item.description}</p>
              <div className="flex flex-wrap items-center gap-2">
                {item.mostLoved ? (
                  <span className="rounded-full bg-clay-500 px-3 py-1 text-xs font-semibold text-white">Most loved</span>
                ) : null}
                {item.tags.map((tag) => (
                  <span key={tag} className="rounded-full bg-sand-100 px-3 py-1 text-xs font-medium text-stone-700">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
      {filteredItems.length === 0 ? (
        <div className="rounded-xl border border-dashed border-stone-300 bg-white p-6 text-center text-sm text-stone-600">
          Không tìm thấy món phù hợp. Thử từ khóa khác nhé.
        </div>
      ) : null}
    </div>
  );
}
