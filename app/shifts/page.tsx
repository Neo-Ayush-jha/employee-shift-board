"use client";
import Protected from "../components/Protected";
import TopBar from "../components/TopBar";
import ShiftsInner from "./ShiftsInner";

export default function ShiftsPage() {
  return (
    <Protected>
      <TopBar />
      <ShiftsInner />
    </Protected>
  );
}
