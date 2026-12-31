import { Tag } from "./tag";

export type Bookmark = {
  id: number;
  title: string;
  url: string;
  created_at: string;
  updated_at: string;
  tags: Tag[];
};
