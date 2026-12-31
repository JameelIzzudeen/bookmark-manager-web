"use client";
import { BookmarkItem } from "@/components/BookmarkItem";
import FormDialog from "@/components/FormDialog";
import { useBookmarks } from "@/hooks/useBookmarks";
import { useTags } from "@/hooks/useTags";
import { Tag } from "@/types/tag";
import { useCallback, useEffect, useRef, useState } from "react";
import { FaRegBookmark, FaSearch } from "react-icons/fa";
import { VscKebabVertical } from "react-icons/vsc";

export default function Home() {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const bookmarkDialogRef = useRef<HTMLDialogElement>(null);
  const tagDialogRef = useRef<HTMLDialogElement>(null);
  const { bookmarks, addBookmark } = useBookmarks();
  const { tags, addTag } = useTags();

  //TODO: TEMP CODE

  //  /TEMP CODE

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
        <div
          ref={menuRef}
          data-open={isOpen}
          className="flex items-center justify-center relative rounded-full hover:bg-main-content-background-hover data-[open=true]:bg-main-content-background-hover"
        >
          <VscKebabVertical
            className="box-content p-1.5 size-5"
            onClick={() => setIsOpen(!isOpen)}
          />
          {isOpen && (
            <div className="absolute menu-panel">
              <button
                className="menu-panel-item"
                onClick={() => {
                  bookmarkDialogRef.current?.showModal();
                  setIsOpen(false);
                }}
              >
                Add new bookmark
              </button>
              <button
                className="menu-panel-item"
                onClick={() => {
                  tagDialogRef.current?.showModal();
                  setIsOpen(false);
                }}
              >
                Add new tag
              </button>
            </div>
          )}
        </div>
      </div>
      <FormDialog
        ref={bookmarkDialogRef}
        title="Add bookmark"
        fields={[
          { name: "title", label: "Name" },
          { name: "url", label: "URL" },
        ]}
        onSubmit={addBookmark}
      />
      <FormDialog
        ref={tagDialogRef}
        title="Add tag"
        fields={[{ name: "name", label: "Name" }]}
        onSubmit={addTag}
      />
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
            <BookmarkItem key={bookmark.id} bookmark={bookmark} />
          ))}
        </ul>
      </div>
    </div>
  );
}
