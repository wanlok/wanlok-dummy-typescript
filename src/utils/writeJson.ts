import { writeFile } from "node:fs/promises";

export const writeJson = async (content: unknown, filePath: string): Promise<boolean> => {
  try {
    const jsonString = JSON.stringify(content, null, 2);
    await writeFile(filePath, jsonString, "utf8");
    return true;
  } catch (error) {
    console.log(error);
    return false;
  }
};
