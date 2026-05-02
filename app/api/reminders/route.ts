import { NextResponse } from "next/server"
import { getTasksDueSoon } from "@/lib/task-store"

// GET /api/reminders - Check for tasks due soon (within 1 minute window)
export async function GET() {
  const tasksDueSoon = getTasksDueSoon()
  return NextResponse.json(tasksDueSoon)
}
