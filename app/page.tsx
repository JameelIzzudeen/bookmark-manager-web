"use client";
import { useEffect, useState } from "react";
import { FaRegBookmark, FaSearch } from "react-icons/fa";

interface Bookmark {
  id: number;
  title: string;
  url: string;
  created_at: string;
  updated_at: string;
}

function normalizeUrl(input: string): string {
  try {
    const withProto = /^https?:\/\//i.test(input) ? input : `https://${input}`;
    return new URL(withProto).href;
  } catch {
    return ""; // invalid URL
  }
}

export default function Home() {
  const [bookmarks, setBookmarks] = useState<Bookmark[]>([]);

  useEffect(() => {
    fetch("/api/bookmark")
      .then((res) => res.json())
      .then(setBookmarks);
  }, []);

  return (
    <>
      <div className="flex flex-col gap-7">
        <div>
          <h1 className="flex items-center gap-2 text-2xl font-bold tracking-tight">
            <FaRegBookmark className="text-blue-600" />
            Bookmark Manager
          </h1>
        </div>
        <div className="flex gap-2.5">
          <input
            type="text"
            className="border border-[#DADADA] rounded-[10px] h-11 px-3.5 py-3"
            placeholder="Paste a URL"
          />
          <input
            type="text"
            className="border border-[#DADADA] rounded-[10px] h-11 px-3.5 py-3"
            placeholder="Tags"
          />
          <input
            type="button"
            className="bg-[#2B50E6] text-white rounded-[10px] px-5.5 py-3 text-sm"
            value="Save"
          />
        </div>
        <div className="relative">
          <FaSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            className=" bg-[#F7F7F7] rounded-[10px] h-11 pr-3.5 pl-10 py-3"
            placeholder="Search by title, URL or tag"
          />
        </div>
        <div>
          <ul className="divide-y divide-gray-200 border border-gray-200">
            {bookmarks.map((bookmark) => (
              <li key={bookmark.id} className="w-50 py-2">
                <a
                  href={normalizeUrl(bookmark.url)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <h4 className="font-medium">{bookmark.title}</h4>
                  <p className="text-[#6B6B6B] text-xs">{bookmark.url}</p>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}
