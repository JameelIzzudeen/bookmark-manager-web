"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { FaRegBookmark, FaSearch } from "react-icons/fa";
import { LuPenLine, LuTrash } from "react-icons/lu";
import { VscKebabVertical } from "react-icons/vsc";

interface Bookmark {
  id: number;
  title: string;
  url: string;
  created_at: string;
  updated_at: string;
  tags: Tag[];
}

interface Tag {
  id: number;
  name: string;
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

function handleKebab() {
  console.log("Kebab");
}

function addBookmark() {
  console.log("add bookmark");
}
function addTag() {
  console.log("add Tag");
}

async function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
  e.preventDefault();
  const form = new FormData(e.currentTarget);

  const res = await fetch("/api/bookmark", {
    method: "POST",
    headers: { "Content-Type": "application" },
    body: JSON.stringify({
      title: form.get("title"),
      url: form.get("url"),
      tags: form.get("tags"),
    }),
  });
}

export default function Home() {
  const [bookmarks, setBookmarks] = useState<Bookmark[]>([]);
  const [tags, setTags] = useState<Tag[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetch("/api/bookmark")
      .then((res) => res.json())
      .then(setBookmarks);
  }, []);

  useEffect(() => {
    fetch("/api/tag")
      .then((res) => res.json())
      .then(setTags);
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (e: PointerEvent) => {
      if (!menuRef.current?.contains(e.target as Node)) setIsOpen(false);
    };

    document.addEventListener("pointerdown", handleClickOutside);
    return () =>
      document.removeEventListener("pointerdown", handleClickOutside);
  }, [isOpen]);

  return (
    <div className="flex flex-col gap-7 max-w-3xl w-full">
      <div className="flex items-center justify-between">
        <h1 className="flex items-center gap-2 text-2xl font-bold tracking-tight">
          <FaRegBookmark className="text-blue-600" />
          Bookmark Manager
        </h1>
        {/* <p className="text-sm text-[#6B6B6B]">{bookmarks.length} bookmarks</p> */}
        <div
          data-open={isOpen}
          className="flex items-center justify-center relative rounded-full hover:bg-main-content-background-hover data-[open=true]:bg-main-content-background-hover"
        >
          <VscKebabVertical
            className="box-content p-1.5 size-5"
            onClick={() => setIsOpen(!isOpen)}
          />
          {isOpen && (
            <div className="absolute menu-panel">
              <button className="menu-panel-item" onClick={addBookmark}>
                Add new bookmark
              </button>
              <button className="menu-panel-item" onClick={addTag}>
                Add new tag
              </button>
            </div>
          )}
        </div>
      </div>
      {/* <div className="flex gap-2.5">
        <input
          type="text"
          className="border border-[#DADADA] placeholder:text-[#6B6B6B] rounded-[10px] h-11 px-3.5 py-3 flex-2"
          placeholder="Paste a URL"
          name="url"
        />
        <input
          type="text"
          className="border border-[#DADADA] placeholder:text-[#6B6B6B] rounded-[10px] h-11 px-3.5 py-3 flex-1"
          placeholder="Tags"
        />
        <input
          type="button"
          className="bg-[#2B50E6] text-white rounded-[10px] px-5.5 py-3 text-sm"
          value="Save"
        />
      </div> */}
      <div className="relative">
        <FaSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#6B6B6B]" />
        <input
          type="text"
          className=" bg-[#F7F7F7] placeholder:text-[#6B6B6B] rounded-[10px] h-11 pr-3.5 pl-10 py-3 w-full"
          placeholder="Search by title, URL or tag"
        />
      </div>
      <div className="flex flex-col gap-4">
        <div className="flex gap-x-2">
          <div className="flex items-center gap-1.5 bg-[#111111] px-3.5 py-2 rounded-full">
            <p className="text-white text-sm">All</p>
            <p className="text-[#C9C9C9] text-sm">{bookmarks.length}</p>
          </div>
          {tags.map((tag) => (
            <div
              className="flex items-center gap-1.5 bg-white px-3.5 py-2 rounded-full border border-[#E3E3E3] hover:bg-main-content-background-hover"
              key={tag.id}
            >
              <p className="text-[#333333] text-sm">{tag.name}</p>
              <p className="text-[#6B6B6B] text-sm">{bookmarks.length}</p>
            </div>
          ))}
        </div>
        <ul className="divide-y divide-gray-200 border-y border-gray-200">
          {bookmarks.map((bookmark) => (
            <li
              key={bookmark.id}
              className="flex items-center [&:has(a:hover)_.hl]:bg-main-content-background-hover"
            >
              <div className="flex w-full items-center py-2 gap-3.5 hl">
                <div className="flex items-center">
                  <Image
                    src="globe.svg"
                    alt="Bookmark Icon"
                    width={32}
                    height={32}
                  />
                </div>
                <div className="flex-auto hl">
                  <a
                    href={normalizeUrl(bookmark.url)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <h4 className="font-medium">{bookmark.title}</h4>
                    <p className="text-[#6B6B6B] text-xs">{bookmark.url}</p>
                  </a>
                </div>
                <div className="flex w-fit h-fit items-center gap-x-1.5 ">
                  {bookmark.tags.map((tag) => (
                    <div
                      className="flex justify-center rounded-full bg-[#F3F3F3] text-[#444444] text-xs px-2.5 py-0.75"
                      key={tag.id}
                    >
                      <p>{tag.name}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex items-center">
                <div className="flex items-center justify-center size-11">
                  <LuPenLine className="size-4.5" />
                </div>
                <div className="flex items-center justify-center size-11">
                  <LuTrash className="size-4.5" />
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
