import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import TeamPage from "@/pages/TeamPage";

afterEach(cleanup);

const existingMembers = [
  "Sailesh Pattnaik",
  "Pragya Patnaik",
  "Richard Eddington",
  "Jayanth Sai Srinivas",
  "Samarth Manojkumar Naik",
  "Tanay Chordia",
  "Lucas Ballario",
  "Hrishiraj",
  "Christin",
  "Abinaya",
  "Ayomiposi David Dairo",
  "Rakshitha",
  "James Mwathi",
  "Bibhuti Bhusan Biswal",
  "Harsh Garg",
  "Abhinaya R",
  "Rohit Maurya",
  "Samarth Guddadar",
  "Frank Jiang",
  "Werner Docx",
  "Aayush Kumar",
  "Palak Ahuja",
  "Ambrose Othniel",
  "Prerana Veerabhadrappa Kadi",
  "Henry Tian",
];

const addedMembers = [
  "Bharath",
  "Chaitanya Dhamdhere",
  "Manthan",
  "Merih",
  "Shivam",
  "Swetha",
  "Uday",
];

describe("Team roster expansion", () => {
  it("retains all 25 existing members and adds seven supplied profiles", () => {
    render(<TeamPage />);

    const names = screen.getAllByRole("heading", { level: 3 }).map((heading) => heading.textContent);

    expect(names).toHaveLength(32);
    expect(new Set(names).size).toBe(32);
    expect(names).toEqual(expect.arrayContaining([...existingMembers, ...addedMembers]));

    for (const name of addedMembers) {
      expect(screen.getByRole("img", { name })).toBeInTheDocument();
    }
    expect(screen.getAllByText("HireXAI Team")).toHaveLength(7);
  });
});