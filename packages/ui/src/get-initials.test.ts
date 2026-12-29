import { expect, test } from "vitest";
import { getInitials } from "./get-initials";

test.each([
  ["  Freddie Mercury ", "FM"],
  ["Prince", "P"],
  ["Élodie Durand", "ÉD"],
  [" ", "?"],
])("derives avatar initials from %j", (name, initials) => {
  expect(getInitials(name)).toBe(initials);
});
