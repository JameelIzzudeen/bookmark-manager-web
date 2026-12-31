import { Tag } from "@/types/tag";
import { useCallback, useEffect, useState } from "react";

export function useTags() {
  const [tags, setTags] = useState<Tag[]>([]);

  const loadTag = useCallback(async () => {
    fetch("/api/tag")
      .then((res) => res.json())
      .then(setTags);
  }, []);

  useEffect(() => {
    loadTag();
  }, [loadTag]);

  async function addTag(data: FormData) {
    const res = await fetch("/api/tag", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: data.get("name"),
      }),
    });
    if (!res.ok) {
      const body = await res.json().catch(() => null);
      throw new Error(body.error, { cause: body.field });
    }
    loadTag();
  }

  return { tags, addTag };
}
