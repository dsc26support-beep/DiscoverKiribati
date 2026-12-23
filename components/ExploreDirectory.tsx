"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { categoryLabels } from "@/lib/labels";
import {
  buildQueryString,
  defaultFilters,
  filterBusinesses,
  hasActiveFilters as anyFilterActive,
  parseFilters,
  type ExploreFilters,
} from "@/lib/explore";
import type { Business, BusinessCategory } from "@/lib/types";
import BusinessCard from "@/components/BusinessCard";
import EmptyState from "@/components/EmptyState";

const categories = Object.keys(categoryLabels) as BusinessCategory[];

export default function ExploreDirectory({
  businesses,
}: {
  businesses: Business[];
}) {
  const searchParams = useSearchParams();

  const islands = useMemo(
    () => Array.from(new Set(businesses.map((b) => b.island))).sort(),
    [businesses],
  );

  // Filters start from the URL so a shared link reproduces the same view.
  const [filters, setFilters] = useState<ExploreFilters>(() =>
    parseFilters(searchParams, islands),
  );
  const { query, category, island } = filters;

  const results = useMemo(
    () => filterBusinesses(businesses, filters),
    [businesses, filters],
  );

  const hasActiveFilters = anyFilterActive(filters);

  // Every change also rewrites the address bar (replace, not push, so the
  // back button still leaves the page rather than stepping through keystrokes).
  function update(next: ExploreFilters) {
    setFilters(next);
    window.history.replaceState(
      null,
      "",
      `${window.location.pathname}${buildQueryString(next)}`,
    );
  }

  function clearFilters() {
    update(defaultFilters);
  }

  return (
    <div>
      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
        <label htmlFor="explore-search" className="sr-only">
          Search the directory
        </label>
        <input
          id="explore-search"
          type="search"
          value={query}
          onChange={(e) => update({ ...filters, query: e.target.value })}
          placeholder="Search by name, keyword, or location…"
          className="w-full min-w-[220px] flex-1 rounded-full border border-grey/30 px-5 py-3 text-sm focus:border-lagoon focus:outline-none sm:w-auto"
        />

        <label htmlFor="explore-category" className="sr-only">
          Filter by category
        </label>
        <select
          id="explore-category"
          value={category}
          onChange={(e) =>
            update({
              ...filters,
              category: e.target.value as BusinessCategory | "all",
            })
          }
          className="rounded-full border border-grey/30 px-4 py-3 text-sm focus:border-lagoon focus:outline-none"
        >
          <option value="all">All categories</option>
          {categories.map((c) => (
            <option key={c} value={c}>
              {categoryLabels[c]}
            </option>
          ))}
        </select>

        <label htmlFor="explore-island" className="sr-only">
          Filter by island
        </label>
        <select
          id="explore-island"
          value={island}
          onChange={(e) => update({ ...filters, island: e.target.value })}
          className="rounded-full border border-grey/30 px-4 py-3 text-sm focus:border-lagoon focus:outline-none"
        >
          <option value="all">All islands</option>
          {islands.map((i) => (
            <option key={i} value={i}>
              {i}
            </option>
          ))}
        </select>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={clearFilters}
            className="rounded-full border border-grey/30 px-4 py-3 text-sm font-semibold text-charcoal hover:border-coral hover:text-coral"
          >
            Clear filters
          </button>
        )}
      </div>

      <p className="mt-4 text-sm text-grey" role="status">
        {results.length} {results.length === 1 ? "listing" : "listings"} found
      </p>

      {results.length === 0 ? (
        <div className="mt-6">
          <EmptyState
            title="No listings match those filters"
            description="Try a different search term, or clear your filters to see the full directory."
            action={
              <button
                type="button"
                onClick={clearFilters}
                className="rounded-full bg-ocean px-5 py-2.5 text-sm font-semibold text-warm-white hover:bg-lagoon"
              >
                Clear filters
              </button>
            }
          />
        </div>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((business) => (
            <BusinessCard key={business.id} business={business} />
          ))}
        </div>
      )}
    </div>
  );
}
