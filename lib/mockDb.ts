/* eslint-disable @typescript-eslint/no-explicit-any */
// lib/mockDb.ts - UPDATED with proper IDs
import { v4 as uuidv4 } from "uuid";

type Announcement = { id: string; title: string; body: string; date: string };
type Complaint = {
  id: string;
  title: string;
  body: string;
  status: "Pending" | "In Progress" | "Resolved";
  date: string;
};
type Payment = { id: string; amount: number; date: string; note?: string };
type VisitorPass = {
  id: string;
  name: string;
  phone: string;
  date: string;
  slot: string;
};

if (!(global as any).MOCK_DB) {
  (global as any).MOCK_DB = {
    announcements: [
      {
        id: uuidv4(),
        title: "Water Tank Cleaning",
        body: "Water tank cleaning on Sunday, 8 AM. Please store water.",
        date: new Date().toISOString(),
      },
      {
        id: uuidv4(),
        title: "Monthly Maintenance Due",
        body: "Maintenance due by 5th of the month. Please pay via portal.",
        date: new Date().toISOString(),
      },
    ] as Announcement[],
    complaints: [
      {
        id: uuidv4(),
        title: "Staircase Light",
        body: "Light on 3rd floor not working",
        status: "Pending",
        date: new Date().toISOString(),
      },
    ] as Complaint[],
    payments: [
      {
        id: uuidv4(),
        amount: 1500,
        date: new Date().toISOString(),
        note: "Maintenance Oct",
      },
    ] as Payment[],
    visitors: [] as VisitorPass[],
  };
}

export const db = (global as any).MOCK_DB as {
  announcements: Announcement[];
  complaints: Complaint[];
  payments: Payment[];
  visitors: VisitorPass[];
};
