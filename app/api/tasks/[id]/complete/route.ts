import { NextResponse } from "next/server"
import { completeTask } from "@/lib/task-store"

// PUT /api/tasks/:id/complete - Mark a task as complete
export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const task = completeTask(id)
  
  if (!task) {
    return NextResponse.json({ error: "Task not found" }, { status: 404 })
  }
  
  return NextResponse.json(task)
}
