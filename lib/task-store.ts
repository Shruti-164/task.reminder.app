import { Task } from "./types"

// In-memory task storage (in production, use a database)
// Start with empty task list - user will add their own tasks
const tasks: Task[] = []

export function getAllTasks(): Task[] {
  return [...tasks].sort((a, b) => {
    const dateA = new Date(`${a.date}T${a.time}`)
    const dateB = new Date(`${b.date}T${b.time}`)
    return dateA.getTime() - dateB.getTime()
  })
}

export function getTaskById(id: string): Task | undefined {
  return tasks.find((task) => task.id === id)
}

export function addTask(taskData: Omit<Task, "id" | "createdAt" | "completed">): Task {
  const newTask: Task = {
    ...taskData,
    id: Date.now().toString(),
    completed: false,
    createdAt: new Date().toISOString(),
  }
  tasks.push(newTask)
  return newTask
}

export function updateTask(id: string, updates: Partial<Task>): Task | null {
  const index = tasks.findIndex((task) => task.id === id)
  if (index === -1) return null
  tasks[index] = { ...tasks[index], ...updates }
  return tasks[index]
}

export function deleteTask(id: string): boolean {
  const index = tasks.findIndex((task) => task.id === id)
  if (index === -1) return false
  tasks.splice(index, 1)
  return true
}

export function completeTask(id: string): Task | null {
  return updateTask(id, { completed: true })
}

export function getTasksDueNow(): Task[] {
  const now = new Date()
  const currentDate = now.toISOString().split("T")[0]
  const currentHour = now.getHours().toString().padStart(2, "0")
  const currentMinute = now.getMinutes().toString().padStart(2, "0")
  const currentTime = `${currentHour}:${currentMinute}`

  // Find tasks that are due now (exact date and time match)
  const dueTasks = tasks.filter((task) => {
    // Only tasks with reminder enabled and not completed
    if (!task.reminder || task.completed) return false
    
    // Check if date matches
    if (task.date !== currentDate) return false
    
    // Check if time matches (exact minute match)
    if (task.time !== currentTime) return false
    
    return true
  })

  return dueTasks
}

// Get tasks due within the next minute (for more reliable notifications)
export function getTasksDueSoon(): Task[] {
  const now = new Date()
  const currentDate = now.toISOString().split("T")[0]
  
  // Find tasks that are due within the current minute or upcoming minute
  const dueTasks = tasks.filter((task) => {
    if (!task.reminder || task.completed) return false
    if (task.date !== currentDate) return false
    
    const [taskHour, taskMinute] = task.time.split(":").map(Number)
    const taskDateTime = new Date(task.date)
    taskDateTime.setHours(taskHour, taskMinute, 0, 0)
    
    const diffMs = taskDateTime.getTime() - now.getTime()
    // Due within -60 seconds to +60 seconds (1 minute window)
    return diffMs >= -60000 && diffMs <= 60000
  })

  return dueTasks
}
