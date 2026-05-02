export interface Task {
  id: string
  title: string
  description: string
  date: string
  time: string
  priority: "low" | "medium" | "high"
  completed: boolean
  category?: string
  reminder: boolean
  createdAt: string
}

export interface TaskFormData {
  title: string
  description: string
  date: string
  time: string
  priority: "low" | "medium" | "high"
  category?: string
  reminder: boolean
}
