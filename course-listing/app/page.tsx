"use client";
import { useState } from "react";

const courses = [
  { id: 1, name: "Web Development", category: "Tech" },
  { id: 2, name: "Graphic Design", category: "Design" },
  { id: 3, name: "Data Science", category: "Tech" },
  { id: 4, name: "Digital Marketing", category: "Business" },
  { id: 5, name: "UI/UX Design", category: "Design" },
  { id: 6, name: "Python Programming", category: "Tech" },
];

export default function Home() {
  const [search, setSearch] = useState("");

  const filtered = courses.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold mb-6">Course Listing</h1>
      <input
        type="text"
        placeholder="Search by name or category..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="border p-2 rounded w-full mb-6"
      />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {filtered.map((course) => (
          <div key={course.id} className="border p-4 rounded shadow">
            <h2 className="text-xl font-semibold">{course.name}</h2>
            <p className="text-gray-500">{course.category}</p>
          </div>
        ))}
      </div>
    </main>
  );
}