"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

const categories = ["Wedding", "Birthday", "Corporate", "Private", "Decoration", "Other"];

export default function ServiceCategories() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  return (
      <section className="section-block" aria-labelledby="service-categories-heading">
      <h2 id="service-categories-heading">Service Categories</h2>
      <div className="category-list">
        {categories.map((item) => (
          <Button
            className="category-chip"
            variant={selectedCategory === item ? "secondary" : "outline"}
            type="button"
            key={item}
            aria-pressed={selectedCategory === item}
            onClick={() => setSelectedCategory(selectedCategory === item ? null : item)}
          >
            {item}
          </Button>
        ))}
      </div>
    </section>
  );
}