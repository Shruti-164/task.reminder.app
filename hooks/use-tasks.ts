"use client"

import useSWR from "swr"
import { Task, TaskFormData } from "@/lib/types"

const fetcher = (url: string) => fetch(url).then((res) => res.json())

export function useTasks() {
  const { data, error, isLoading, mutate } = useSWR<Task[]>("/api/tasks", fetcher, {
    refreshInterval: 30000, // Refresh every 30 seconds
  })

  const addTask = async (taskData: TaskFormData) => {
    const response = await fetch("/api/tasks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(taskData),
    })
    if (!response.ok) throw new Error("Failed to add task")
    const newTask = await response.json()
    mutate()
    return newTask
  }

  const updateTask = async (id: string, updates: Partial<Task>) => {
    const response = await fetch(`/api/tasks/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updates),
    })
    if (!response.ok) throw new Error("Failed to update task")
    const updatedTask = await response.json()
    mutate()
    return updatedTask
  }

  const deleteTask = async (id: string) => {
    const response = await fetch(`/api/tasks/${id}`, {
      method: "DELETE",
    })
    if (!response.ok) throw new Error("Failed to delete task")
    mutate()
  }

  const completeTask = async (id: string) => {
    const response = await fetch(`/api/tasks/${id}/complete`, {
      method: "PUT",
    })
    if (!response.ok) throw new Error("Failed to complete task")
    const updatedTask = await response.json()
    mutate()
    return updatedTask
  }

  const toggleComplete = async (id: string) => {
    const task = data?.find((t) => t.id === id)
    if (!task) return
    return updateTask(id, { completed: !task.completed })
  }

  return {
    tasks: data || [],
    isLoading,
    isError: error,
    addTask,
    updateTask,
    deleteTask,
    completeTask,
    toggleComplete,
    refresh: mutate,
  }
}

export function useReminders() {
  const { data, mutate } = useSWR<Task[]>("/api/reminders", fetcher, {
    refreshInterval: 5000, // Check every 5 seconds for accurate timing
  })

  return {
    reminders: data || [],
    refresh: mutate,
  }
}
