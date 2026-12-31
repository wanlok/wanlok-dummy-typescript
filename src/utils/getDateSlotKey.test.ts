import { getDateSlotKey } from "./getDateSlotKey";

describe("getDateSlotKey", () => {
  it.each([
    [0, 0, "202612311"],
    [5, 59, "202612311"],
    [6, 0, "202612312"],
    [11, 59, "202612312"],
    [12, 0, "202612313"],
    [17, 59, "202612313"],
    [18, 0, "202612314"],
    [23, 59, "202612314"]
  ])("returns the slot key for %i:%i", (hour, minute, expected) => {
    expect(getDateSlotKey(new Date(2026, 11, 31, hour, minute))).toBe(expected);
  });
});
