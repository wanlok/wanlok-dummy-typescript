import { readFile } from "node:fs/promises";
import { isFileExists } from "./isFileExists";

export const getJsonFile = async <T>(filePath: string): Promise<T | null> => {
  if (!isFileExists(filePath)) {
    return null;
  }
  const content = await readFile(filePath, "utf8");
  if (content.trim() === "") {
    return null;
  }
  return JSON.parse(content) as T;
};
