import { NextResponse } from "next/server"
import { getTaskById, updateTask, deleteTask } from "@/lib/task-store"

// GET /api/tasks/:id - Get a specific task
export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const task = getTaskById(id)
  
  if (!task) {
    return NextResponse.json({ error: "Task not found" }, { status: 404 })
  }
  
  return NextResponse.json(task)
}

// PUT /api/tasks/:id - Update a task
export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const body = await request.json()
    const updatedTask = updateTask(id, body)
    
    if (!updatedTask) {
      return NextResponse.json({ error: "Task not found" }, { status: 404 })
    }
    
    return NextResponse.json(updatedTask)
  } catch {
    return NextResponse.json(
      { error: "Invalid request body" },
      { status: 400 }
    )
  }
}

// DELETE /api/tasks/:id - Delete a task
export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const deleted = deleteTask(id)
  
  if (!deleted) {
    return NextResponse.json({ error: "Task not found" }, { status: 404 })
  }
  
  return NextResponse.json({ success: true })
}
