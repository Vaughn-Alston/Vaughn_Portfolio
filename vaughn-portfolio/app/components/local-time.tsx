import { connection } from "next/server";
import LiveClock from "@/app/components/live-clock";
import { getCurrentTime } from "@/app/GrabTime/time";

export default async function LocalTime() {
  await connection();
  const time = await getCurrentTime();
  return <LiveClock initialTime={time} />;
}
