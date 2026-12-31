import { formatDate } from "./formatDate";

export const getDateSlotKey = (date: Date): string => {
  const slot = Math.floor(date.getHours() / 6) + 1;
  return `${formatDate(date)}${slot}`;
};
