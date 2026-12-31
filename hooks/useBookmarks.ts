import { Bookmark } from "@/types/bookmark";
import { useCallback, useEffect, useState } from "react";

export function useBookmarks() {
  const [bookmarks, setBookmarks] = useState<Bookmark[]>([]);

  const loadBookmark = useCallback(async () => {
    fetch("/api/bookmark")
      .then((res) => res.json())
      .then(setBookmarks);
  }, []);

  useEffect(() => {
    loadBookmark();
  }, [loadBookmark]);

  async function addBookmark(data: FormData) {
    const res = await fetch("/api/bookmark", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: data.get("title"),
        url: data.get("url"),
      }),
    });
    if (!res.ok) {
      const body = await res.json().catch(() => null);
      throw new Error(body?.error, { cause: body.field });
    }
    loadBookmark();
    console.log("Add Bookmark Submitted");
  }

  async function editBookmark(bookmarkId: number, data: FormData) {
    const res = await fetch(`/api/bookmark/${bookmarkId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: data.get("title"),
        url: data.get("url"),
      }),
    });
    loadBookmark();
  }

  async function deleteBookmark(bookmarkId: number) {
    const res = await fetch(`/api/bookmark/${bookmarkId}`, {
      method: "DELETE",
    });
    loadBookmark();
  }

  return { bookmarks, addBookmark, editBookmark, deleteBookmark };
}
