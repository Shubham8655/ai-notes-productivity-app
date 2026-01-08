'use client';
import { useState, useEffect } from "react";

export default function Notes() {
  const [notes, setNotes] = useState<string[]>([]);
  const [text, setText] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem("notes");
    if (saved) setNotes(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  return (
    <div>
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Write a note..."
        className="p-2 border rounded w-full"
      />
      <button
        onClick={() => {
          setNotes([...notes, text]);
          setText("");
        }}
        className="mt-2 px-4 py-2 bg-black text-white rounded"
      >
        Add Note
      </button>

      <ul className="mt-4">
        {notes.map((n, i) => (
          <li key={i} className="bg-white p-2 mb-2 rounded shadow">
            {n}
          </li>
        ))}
      </ul>
    </div>
  );
}