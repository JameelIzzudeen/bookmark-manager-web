import { useRef, useState, useCallback } from "react";
import Image from "next/image";
import { LuPenLine, LuTrash } from "react-icons/lu";
import FormDialog from "./FormDialog";
import { normalizeUrl } from "@/utils/utils";
import { Bookmark } from "@/types/bookmark";
import { useBookmarks } from "@/hooks/useBookmarks";

export function BookmarkItem({ bookmark }: { bookmark: Bookmark }) {
  const dialogRef = useRef<React.ComponentRef<typeof FormDialog>>(null);
  const { editBookmark, deleteBookmark } = useBookmarks();

  return (
    <li
      key={bookmark.id}
      className="flex items-center [&:has(a:hover)_.hl]:bg-main-content-background-hover"
    >
      <div className="flex w-full items-center py-2 gap-3.5 hl">
        <div className="flex items-center">
          <Image src="globe.svg" alt="Bookmark Icon" width={32} height={32} />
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
          <LuPenLine
            className="size-4.5"
            onClick={() => dialogRef.current?.showModal()}
          />
        </div>
        <div className="flex items-center justify-center size-11">
          <LuTrash
            className="size-4.5"
            onClick={() => deleteBookmark(bookmark.id)}
          />
        </div>
      </div>
      <FormDialog
        ref={dialogRef}
        title="Edit bookmark"
        fields={[
          {
            name: "title",
            label: "Name",
            defaultValue: bookmark.title,
          },
          { name: "url", label: "URL", defaultValue: bookmark.url },
        ]}
        onSubmit={(data) => editBookmark(bookmark.id, data)}
      />
    </li>
  );
}
