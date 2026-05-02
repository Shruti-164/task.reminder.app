import { NextResponse } from "next/server"
import { getAllTasks, addTask } from "@/lib/task-store"

// GET /api/tasks - Get all tasks
export async function GET() {
  const tasks = getAllTasks()
  return NextResponse.json(tasks)
}

// POST /api/tasks - Add a new task
export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { title, description, date, time, priority, category, reminder } = body

    if (!title || !date || !time || !priority) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      )
    }

    const newTask = addTask({
      title,
      description: description || "",
      date,
      time,
      priority,
      category: category || "general",
      reminder: reminder ?? true,
    })

    return NextResponse.json(newTask, { status: 201 })
  } catch {
    return NextResponse.json(
      { error: "Invalid request body" },
      { status: 400 }
    )
  }
}
