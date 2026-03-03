import { SeatingPuzzleData } from "@/components/puzzle/SeatingPuzzle";

// Helper to get adjacent seats in circular arrangement
const getCircularAdjacent = (seatIndex: number, totalSeats: number): number[] => {
  const prev = (seatIndex - 1 + totalSeats) % totalSeats;
  const next = (seatIndex + 1) % totalSeats;
  return [prev, next];
};

export const seatingPuzzles: SeatingPuzzleData[] = [
  {
    id: "circular-easy-1",
    title: "The Dinner Party",
    description: "Six friends are seated around a circular table. Use the clues to figure out where each person sits.",
    layoutType: "circular",
    seats: ["1", "2", "3", "4", "5", "6"],
    characters: [
      { id: "alice", name: "Alice", avatar: "👩", gender: "female" },
      { id: "bob", name: "Bob", avatar: "👨", gender: "male" },
      { id: "carol", name: "Carol", avatar: "👩", gender: "female" },
      { id: "david", name: "David", avatar: "👨", gender: "male" },
      { id: "emma", name: "Emma", avatar: "👩", gender: "female" },
      { id: "frank", name: "Frank", avatar: "👨", gender: "male" },
    ],
    constraints: [
      {
        id: "c1",
        text: "Alice sits in seat 1",
        type: "position",
        validate: (p) => p["1"] === "alice",
      },
      {
        id: "c2",
        text: "Bob sits immediately to the right of Alice",
        type: "adjacent",
        validate: (p) => p["2"] === "bob",
      },
      {
        id: "c3",
        text: "Carol is not adjacent to David",
        type: "not_adjacent",
        validate: (p) => {
          const seats = ["1", "2", "3", "4", "5", "6"];
          const carolSeat = seats.findIndex((s) => p[s] === "carol");
          const davidSeat = seats.findIndex((s) => p[s] === "david");
          if (carolSeat === -1 || davidSeat === -1) return true;
          const adjacent = getCircularAdjacent(carolSeat, 6);
          return !adjacent.includes(davidSeat);
        },
      },
      {
        id: "c4",
        text: "Emma sits directly across from Alice",
        type: "position",
        validate: (p) => p["4"] === "emma",
      },
      {
        id: "c5",
        text: "Frank sits to the immediate left of Emma",
        type: "adjacent",
        validate: (p) => p["3"] === "frank",
      },
    ],
  },
  {
    id: "linear-easy-1",
    title: "The Job Interview Queue",
    description: "Four candidates are waiting in a line for their interview. Arrange them based on the given clues.",
    layoutType: "linear",
    seats: ["1", "2", "3", "4"],
    characters: [
      { id: "priya", name: "Priya", avatar: "👩", gender: "female" },
      { id: "raj", name: "Raj", avatar: "👨", gender: "male" },
      { id: "sana", name: "Sana", avatar: "👩", gender: "female" },
      { id: "tom", name: "Tom", avatar: "👨", gender: "male" },
    ],
    constraints: [
      {
        id: "c1",
        text: "Priya is first in line",
        type: "position",
        validate: (p) => p["1"] === "priya",
      },
      {
        id: "c2",
        text: "Tom is immediately after Sana",
        type: "adjacent",
        validate: (p) => {
          const seats = ["1", "2", "3", "4"];
          const sanaPos = seats.findIndex((s) => p[s] === "sana");
          const tomPos = seats.findIndex((s) => p[s] === "tom");
          return tomPos === sanaPos + 1;
        },
      },
      {
        id: "c3",
        text: "Raj is not at either end",
        type: "position",
        validate: (p) => p["1"] !== "raj" && p["4"] !== "raj",
      },
    ],
  },
  {
    id: "circular-medium-1",
    title: "The Conference Table",
    description: "Eight executives need to be seated around a conference table. Can you solve the arrangement?",
    layoutType: "circular",
    seats: ["1", "2", "3", "4", "5", "6", "7", "8"],
    characters: [
      { id: "alan", name: "Alan", avatar: "👨", gender: "male" },
      { id: "beth", name: "Beth", avatar: "👩", gender: "female" },
      { id: "carl", name: "Carl", avatar: "👨", gender: "male" },
      { id: "diana", name: "Diana", avatar: "👩", gender: "female" },
      { id: "evan", name: "Evan", avatar: "👨", gender: "male" },
      { id: "fiona", name: "Fiona", avatar: "👩", gender: "female" },
      { id: "gary", name: "Gary", avatar: "👨", gender: "male" },
      { id: "helen", name: "Helen", avatar: "👩", gender: "female" },
    ],
    constraints: [
      {
        id: "c1",
        text: "Alan sits in seat 1",
        type: "position",
        validate: (p) => p["1"] === "alan",
      },
      {
        id: "c2",
        text: "Beth sits directly across from Alan",
        type: "position",
        validate: (p) => p["5"] === "beth",
      },
      {
        id: "c3",
        text: "Carl sits to the immediate right of Alan",
        type: "adjacent",
        validate: (p) => p["2"] === "carl",
      },
      {
        id: "c4",
        text: "Diana and Evan are not adjacent",
        type: "not_adjacent",
        validate: (p) => {
          const seats = ["1", "2", "3", "4", "5", "6", "7", "8"];
          const dianaPos = seats.findIndex((s) => p[s] === "diana");
          const evanPos = seats.findIndex((s) => p[s] === "evan");
          if (dianaPos === -1 || evanPos === -1) return true;
          const adjacent = getCircularAdjacent(dianaPos, 8);
          return !adjacent.includes(evanPos);
        },
      },
      {
        id: "c5",
        text: "Fiona sits to the immediate left of Beth",
        type: "adjacent",
        validate: (p) => p["4"] === "fiona",
      },
      {
        id: "c6",
        text: "Gary sits three seats away from Alan (either direction)",
        type: "position",
        validate: (p) => p["4"] === "gary" || p["6"] === "gary",
      },
      {
        id: "c7",
        text: "Helen sits in seat 8",
        type: "position",
        validate: (p) => p["8"] === "helen",
      },
    ],
  },
];

export const getPuzzleById = (id: string): SeatingPuzzleData | undefined => {
  return seatingPuzzles.find((p) => p.id === id);
};

export const getRandomPuzzle = (): SeatingPuzzleData => {
  return seatingPuzzles[Math.floor(Math.random() * seatingPuzzles.length)];
};
