"use client"

import { useState, useEffect } from "react"
import { useTasks, useReminders } from "@/hooks/use-tasks"
import { Task, TaskFormData } from "@/lib/types"
import { Button } from "@/components/ui/button"
import { 
  CheckSquare, 
  Plus,
  Calendar as CalendarIcon,
  Bell,
  LayoutDashboard,
  Trash2,
  CheckCircle2,
  Circle,
  Clock,
  Flag,
  ChevronLeft,
  ChevronRight,
  X,
  Settings,
  Search,
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  LogOut,
  Moon,
  Sun,
  Volume2,
  Globe
} from "lucide-react"

type Screen = "dashboard" | "add-task" | "calendar" | "task-details" | "notifications" | "settings"
type AuthScreen = "login" | "signup" | null

export default function TaskFlowApp() {
  const [activeScreen, setActiveScreen] = useState<Screen>("dashboard")
  const [authScreen, setAuthScreen] = useState<AuthScreen>("signup")
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [userName, setUserName] = useState("")
  const [darkMode, setDarkMode] = useState(false)
  const [selectedTask, setSelectedTask] = useState<Task | null>(null)
  const { tasks, isLoading, addTask, deleteTask, toggleComplete } = useTasks()
  const { reminders } = useReminders()

  // Apply dark mode to document
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark")
    } else {
      document.documentElement.classList.remove("dark")
    }
  }, [darkMode])

  const handleLogin = (name: string) => {
    setUserName(name)
    setIsLoggedIn(true)
    setAuthScreen(null)
  }

  const handleLogout = () => {
    setIsLoggedIn(false)
    setUserName("")
    setAuthScreen("login")
  }

  const todayTasks = tasks.filter(t => t.date === new Date().toISOString().split("T")[0])
  const completedCount = tasks.filter(t => t.completed).length
  const pendingCount = tasks.filter(t => !t.completed).length

  const handleTaskClick = (task: Task) => {
    setSelectedTask(task)
    setActiveScreen("task-details")
  }

  const handleAddTask = async (data: TaskFormData) => {
    await addTask(data)
    setActiveScreen("dashboard")
  }

  const handleBack = () => {
    setSelectedTask(null)
    setActiveScreen("dashboard")
  }

  // Show auth screen if not logged in
  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          {authScreen === "signup" ? (
            <SignUpScreen onSignUp={handleLogin} onSwitchToLogin={() => setAuthScreen("login")} />
          ) : (
            <LoginScreen onLogin={handleLogin} onSwitchToSignUp={() => setAuthScreen("signup")} />
          )}
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background flex">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex w-64 border-r border-border bg-card flex-col">
        <div className="p-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
              <CheckSquare className="h-5 w-5 text-primary-foreground" />
            </div>
            <div>
              <h1 className="font-bold text-lg text-foreground">TaskFlow</h1>
              <p className="text-xs text-muted-foreground">Task Manager</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 px-4 space-y-1">
          {[
            { id: "dashboard" as Screen, icon: LayoutDashboard, label: "Dashboard" },
            { id: "add-task" as Screen, icon: Plus, label: "Add Task" },
            { id: "calendar" as Screen, icon: CalendarIcon, label: "Calendar" },
            { id: "notifications" as Screen, icon: Bell, label: "Notifications", badge: reminders.length },
            { id: "settings" as Screen, icon: Settings, label: "Settings" },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveScreen(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                activeScreen === item.id
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}
            >
              <item.icon className="h-5 w-5" />
              {item.label}
              {item.badge ? (
                <span className="ml-auto px-2 py-0.5 rounded-full bg-destructive text-destructive-foreground text-xs">
                  {item.badge}
                </span>
              ) : null}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-border">
          <div className="p-4 rounded-xl bg-gradient-to-br from-primary/10 to-secondary/10">
            <p className="text-sm font-medium text-foreground">{completedCount} tasks done</p>
            <p className="text-xs text-muted-foreground">{pendingCount} remaining today</p>
            <div className="mt-2 h-2 bg-muted rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-primary to-secondary transition-all"
                style={{ width: `${tasks.length ? (completedCount / tasks.length) * 100 : 0}%` }}
              />
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col">
        {/* Desktop Header */}
        <header className="hidden md:flex items-center justify-between px-8 py-4 border-b border-border bg-card/50">
          <div className="flex items-center gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input 
                type="text"
                placeholder="Search tasks..."
                className="pl-10 pr-4 py-2 rounded-xl bg-muted/50 text-foreground placeholder:text-muted-foreground text-sm border-0 outline-none w-64"
              />
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setActiveScreen("notifications")}
              className="p-2 rounded-lg hover:bg-muted transition-colors relative"
            >
              <Bell className="h-5 w-5 text-muted-foreground" />
              {reminders.length > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-destructive text-destructive-foreground text-xs flex items-center justify-center">
                  {reminders.length}
                </span>
              )}
            </button>
            <button 
              onClick={() => setActiveScreen("settings")}
              className="p-2 rounded-lg hover:bg-muted transition-colors"
            >
              <Settings className="h-5 w-5 text-muted-foreground" />
            </button>
            <div 
              className="w-9 h-9 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center cursor-pointer"
              onClick={() => setActiveScreen("settings")}
            >
              <span className="text-sm font-medium text-primary-foreground">
                {userName ? userName.charAt(0).toUpperCase() : "U"}
              </span>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-4 md:p-8 pb-24 md:pb-8">
          {activeScreen === "dashboard" && (
            <DashboardView 
              tasks={todayTasks} 
              completedCount={completedCount}
              pendingCount={pendingCount}
              isLoading={isLoading}
              onTaskClick={handleTaskClick}
              onToggleComplete={toggleComplete}
              onDeleteTask={deleteTask}
            />
          )}
          {activeScreen === "add-task" && (
            <AddTaskView onSubmit={handleAddTask} onCancel={handleBack} />
          )}
          {activeScreen === "calendar" && (
            <CalendarView tasks={tasks} onTaskClick={handleTaskClick} />
          )}
          {activeScreen === "task-details" && selectedTask && (
            <TaskDetailsView 
              task={selectedTask} 
              onBack={handleBack}
              onToggleComplete={toggleComplete}
              onDelete={deleteTask}
            />
          )}
          {activeScreen === "notifications" && (
            <NotificationsView tasks={tasks} onTaskClick={handleTaskClick} />
          )}
          {activeScreen === "settings" && (
            <SettingsView 
              userName={userName} 
              darkMode={darkMode}
              onToggleDarkMode={() => setDarkMode(!darkMode)}
              onLogout={handleLogout} 
            />
          )}
        </div>

        {/* Mobile Bottom Navigation */}
        <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-card border-t border-border px-4 py-2 z-50">
          <div className="flex items-center justify-around">
            {[
              { id: "dashboard" as Screen, icon: LayoutDashboard },
              { id: "calendar" as Screen, icon: CalendarIcon },
              { id: "add-task" as Screen, icon: Plus, primary: true },
              { id: "notifications" as Screen, icon: Bell },
              { id: "settings" as Screen, icon: Settings },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveScreen(item.id)}
                className={`p-3 rounded-xl transition-colors ${
                  item.primary 
                    ? "bg-gradient-to-br from-primary to-secondary text-primary-foreground"
                    : activeScreen === item.id
                      ? "bg-primary/10 text-primary"
                      : "text-muted-foreground"
                }`}
              >
                <item.icon className="h-5 w-5" />
              </button>
            ))}
          </div>
        </nav>
      </main>


    </div>
  )
}

// Dashboard View Component
function DashboardView({ 
  tasks, 
  completedCount, 
  pendingCount,
  isLoading,
  onTaskClick,
  onToggleComplete,
  onDeleteTask
}: {
  tasks: Task[]
  completedCount: number
  pendingCount: number
  isLoading: boolean
  onTaskClick: (task: Task) => void
  onToggleComplete: (id: string) => void
  onDeleteTask: (id: string) => void
}) {
  const getGreeting = () => {
    const hour = new Date().getHours()
    if (hour < 12) return "Good morning"
    if (hour < 17) return "Good afternoon"
    return "Good evening"
  }

  const priorityColors = {
    high: "text-destructive bg-destructive/10",
    medium: "text-warning bg-warning/10",
    low: "text-muted-foreground bg-muted",
  }

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-foreground">{getGreeting()}!</h1>
        <p className="text-muted-foreground mt-1">You have {pendingCount} tasks pending today</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-4 md:p-6 rounded-2xl bg-gradient-to-br from-primary/10 to-primary/5 border border-primary/10">
          <p className="text-3xl font-bold text-foreground">{completedCount}</p>
          <p className="text-sm text-muted-foreground mt-1">Completed</p>
        </div>
        <div className="p-4 md:p-6 rounded-2xl bg-gradient-to-br from-secondary/10 to-secondary/5 border border-secondary/10">
          <p className="text-3xl font-bold text-foreground">{pendingCount}</p>
          <p className="text-sm text-muted-foreground mt-1">In Progress</p>
        </div>
        <div className="p-4 md:p-6 rounded-2xl bg-gradient-to-br from-accent/10 to-accent/5 border border-accent/10">
          <p className="text-3xl font-bold text-foreground">{tasks.length}</p>
          <p className="text-sm text-muted-foreground mt-1">{"Today's Tasks"}</p>
        </div>
        <div className="p-4 md:p-6 rounded-2xl bg-muted/50 border border-border">
          <p className="text-3xl font-bold text-foreground">
            {tasks.length ? Math.round((completedCount / (completedCount + pendingCount)) * 100) : 0}%
          </p>
          <p className="text-sm text-muted-foreground mt-1">Progress</p>
        </div>
      </div>

      {/* Tasks List */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-foreground">{"Today's Tasks"}</h2>
        </div>

        {isLoading ? (
          <div className="text-center py-8 text-muted-foreground">Loading tasks...</div>
        ) : tasks.length === 0 ? (
          <div className="text-center py-12 rounded-2xl border border-dashed border-border">
            <CheckSquare className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground">No tasks for today</p>
            <p className="text-sm text-muted-foreground">Add a new task to get started</p>
          </div>
        ) : (
          <div className="space-y-3">
            {tasks.map((task) => (
              <div 
                key={task.id}
                className={`p-4 rounded-2xl bg-card border border-border hover:border-primary/30 transition-all cursor-pointer ${
                  task.completed ? "opacity-60" : ""
                }`}
              >
                <div className="flex items-start gap-3">
                  <button 
                    onClick={(e) => { e.stopPropagation(); onToggleComplete(task.id) }}
                    className="mt-0.5"
                  >
                    {task.completed ? (
                      <CheckCircle2 className="h-5 w-5 text-primary" />
                    ) : (
                      <Circle className="h-5 w-5 text-muted-foreground hover:text-primary transition-colors" />
                    )}
                  </button>
                  <div className="flex-1 min-w-0" onClick={() => onTaskClick(task)}>
                    <p className={`font-medium text-foreground ${task.completed ? "line-through" : ""}`}>
                      {task.title}
                    </p>
                    <div className="flex items-center gap-3 mt-2 flex-wrap">
                      <span className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Clock className="h-3.5 w-3.5" />
                        {task.time}
                      </span>
                      <span className={`px-2 py-0.5 rounded-md text-xs font-medium ${priorityColors[task.priority]}`}>
                        {task.priority}
                      </span>
                      {task.reminder && (
                        <span className="flex items-center gap-1 text-xs text-muted-foreground">
                          <Bell className="h-3.5 w-3.5" />
                          Reminder
                        </span>
                      )}
                    </div>
                  </div>
                  <button 
                    onClick={(e) => { e.stopPropagation(); onDeleteTask(task.id) }}
                    className="p-2 rounded-lg hover:bg-destructive/10 text-muted-foreground hover:text-destructive transition-colors"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

// Add Task View
function AddTaskView({ 
  onSubmit, 
  onCancel 
}: { 
  onSubmit: (data: TaskFormData) => void
  onCancel: () => void 
}) {
  const [formData, setFormData] = useState<TaskFormData>({
    title: "",
    description: "",
    date: new Date().toISOString().split("T")[0],
    time: "09:00",
    priority: "medium",
    category: "work",
    reminder: true,
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.title.trim()) return
    onSubmit(formData)
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="flex items-center gap-4 mb-6">
        <button onClick={onCancel} className="p-2 rounded-lg hover:bg-muted transition-colors md:hidden">
          <ChevronLeft className="h-5 w-5" />
        </button>
        <h1 className="text-2xl font-bold text-foreground">Add New Task</h1>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">Title</label>
          <input
            type="text"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            placeholder="Enter task title"
            className="w-full p-4 rounded-2xl bg-muted/50 text-foreground placeholder:text-muted-foreground border border-border focus:border-primary outline-none transition-colors"
            required
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">Description</label>
          <textarea
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            placeholder="Add description..."
            rows={4}
            className="w-full p-4 rounded-2xl bg-muted/50 text-foreground placeholder:text-muted-foreground border border-border focus:border-primary outline-none transition-colors resize-none"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">Date</label>
            <input
              type="date"
              value={formData.date}
              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              className="w-full p-4 rounded-2xl bg-muted/50 text-foreground border border-border focus:border-primary outline-none transition-colors"
              required
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">Time</label>
            <input
              type="time"
              value={formData.time}
              onChange={(e) => setFormData({ ...formData, time: e.target.value })}
              className="w-full p-4 rounded-2xl bg-muted/50 text-foreground border border-border focus:border-primary outline-none transition-colors"
              required
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">Priority</label>
          <div className="flex gap-3">
            {(["low", "medium", "high"] as const).map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setFormData({ ...formData, priority: p })}
                className={`flex-1 p-3 rounded-xl capitalize font-medium transition-colors ${
                  formData.priority === p
                    ? p === "high" 
                      ? "bg-destructive text-destructive-foreground" 
                      : p === "medium"
                        ? "bg-warning text-warning-foreground"
                        : "bg-muted text-foreground"
                    : "bg-muted/50 text-muted-foreground hover:bg-muted"
                }`}
              >
                <Flag className="h-4 w-4 inline-block mr-2" />
                {p}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">Category</label>
          <div className="flex gap-3 flex-wrap">
            {["work", "personal", "health", "finance"].map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFormData({ ...formData, category: cat })}
                className={`px-4 py-2 rounded-xl capitalize font-medium transition-colors ${
                  formData.category === cat
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted/50 text-muted-foreground hover:bg-muted"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between p-4 rounded-2xl bg-muted/50 border border-border">
          <div className="flex items-center gap-3">
            <Bell className="h-5 w-5 text-muted-foreground" />
            <div>
              <p className="font-medium text-foreground">Set Reminder</p>
              <p className="text-sm text-muted-foreground">Get notified when task is due</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setFormData({ ...formData, reminder: !formData.reminder })}
            className={`w-12 h-6 rounded-full transition-colors relative ${
              formData.reminder ? "bg-primary" : "bg-muted"
            }`}
          >
            <span 
              className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${
                formData.reminder ? "left-7" : "left-1"
              }`} 
            />
          </button>
        </div>

        <div className="flex gap-4 pt-4">
          <Button type="button" variant="outline" onClick={onCancel} className="flex-1 h-12 rounded-2xl">
            Cancel
          </Button>
          <Button type="submit" className="flex-1 h-12 rounded-2xl bg-gradient-to-r from-primary to-secondary">
            Create Task
          </Button>
        </div>
      </form>
    </div>
  )
}

// Calendar View
function CalendarView({ 
  tasks, 
  onTaskClick 
}: { 
  tasks: Task[]
  onTaskClick: (task: Task) => void 
}) {
  const [currentMonth, setCurrentMonth] = useState(new Date())
  
  const daysInMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 0).getDate()
  const firstDayOfMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), 1).getDay()
  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]
  const monthName = currentMonth.toLocaleDateString("en-US", { month: "long", year: "numeric" })

  const getTasksForDay = (day: number) => {
    const dateStr = `${currentMonth.getFullYear()}-${String(currentMonth.getMonth() + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`
    return tasks.filter(t => t.date === dateStr)
  }

  const isToday = (day: number) => {
    const today = new Date()
    return today.getDate() === day && 
           today.getMonth() === currentMonth.getMonth() && 
           today.getFullYear() === currentMonth.getFullYear()
  }

  const selectedDay = new Date().getDate()
  const selectedDayTasks = getTasksForDay(selectedDay)

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-foreground">Calendar</h1>
        <div className="flex items-center gap-2">
          <button 
            onClick={() => setCurrentMonth(new Date(currentMonth.setMonth(currentMonth.getMonth() - 1)))}
            className="p-2 rounded-lg hover:bg-muted transition-colors"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <span className="font-medium text-foreground min-w-[140px] text-center">{monthName}</span>
          <button 
            onClick={() => setCurrentMonth(new Date(currentMonth.setMonth(currentMonth.getMonth() + 1)))}
            className="p-2 rounded-lg hover:bg-muted transition-colors"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>

      <div className="bg-card rounded-2xl border border-border p-4 md:p-6">
        <div className="grid grid-cols-7 gap-1 md:gap-2">
          {days.map(day => (
            <div key={day} className="text-center text-xs md:text-sm font-medium text-muted-foreground py-2">
              {day}
            </div>
          ))}
          
          {/* Empty cells for days before the first day of month */}
          {Array.from({ length: firstDayOfMonth }).map((_, i) => (
            <div key={`empty-${i}`} className="aspect-square" />
          ))}
          
          {/* Calendar days */}
          {Array.from({ length: daysInMonth }).map((_, i) => {
            const day = i + 1
            const dayTasks = getTasksForDay(day)
            const hasHighPriority = dayTasks.some(t => t.priority === "high" && !t.completed)
            
            return (
              <div 
                key={day}
                className={`aspect-square p-1 md:p-2 rounded-xl flex flex-col items-center justify-center cursor-pointer transition-colors ${
                  isToday(day) 
                    ? "bg-primary text-primary-foreground" 
                    : dayTasks.length > 0
                      ? "bg-primary/10 hover:bg-primary/20"
                      : "hover:bg-muted"
                }`}
              >
                <span className={`text-sm font-medium ${isToday(day) ? "" : "text-foreground"}`}>{day}</span>
                {dayTasks.length > 0 && !isToday(day) && (
                  <div className="flex gap-0.5 mt-1">
                    <span className={`w-1.5 h-1.5 rounded-full ${hasHighPriority ? "bg-destructive" : "bg-primary"}`} />
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>

      {/* Tasks for selected day */}
      <div className="space-y-3">
        <h2 className="font-semibold text-foreground">{"Today's Schedule"}</h2>
        {selectedDayTasks.length === 0 ? (
          <p className="text-muted-foreground text-sm">No tasks scheduled for today</p>
        ) : (
          selectedDayTasks.map(task => (
            <div 
              key={task.id}
              onClick={() => onTaskClick(task)}
              className="p-4 rounded-2xl bg-card border border-border hover:border-primary/30 cursor-pointer transition-all"
            >
              <div className="flex items-center gap-3">
                <div className={`w-1 h-10 rounded-full ${
                  task.priority === "high" ? "bg-destructive" : 
                  task.priority === "medium" ? "bg-warning" : "bg-muted"
                }`} />
                <div>
                  <p className="font-medium text-foreground">{task.title}</p>
                  <p className="text-sm text-muted-foreground">{task.time}</p>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

// Task Details View
function TaskDetailsView({ 
  task, 
  onBack,
  onToggleComplete,
  onDelete
}: { 
  task: Task
  onBack: () => void
  onToggleComplete: (id: string) => void
  onDelete: (id: string) => void
}) {
  const priorityColors = {
    high: "text-destructive bg-destructive/10",
    medium: "text-warning bg-warning/10",
    low: "text-muted-foreground bg-muted",
  }

  const handleDelete = async () => {
    await onDelete(task.id)
    onBack()
  }

  const handleComplete = async () => {
    await onToggleComplete(task.id)
    onBack()
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="flex items-center gap-4">
        <button onClick={onBack} className="p-2 rounded-lg hover:bg-muted transition-colors">
          <ChevronLeft className="h-5 w-5" />
        </button>
        <h1 className="text-xl font-bold text-foreground flex-1">Task Details</h1>
        <button 
          onClick={handleDelete}
          className="p-2 rounded-lg hover:bg-destructive/10 text-muted-foreground hover:text-destructive transition-colors"
        >
          <Trash2 className="h-5 w-5" />
        </button>
      </div>

      <div className="space-y-6 bg-card rounded-2xl border border-border p-6">
        <div className="flex items-start gap-4">
          <button onClick={handleComplete}>
            {task.completed ? (
              <CheckCircle2 className="h-6 w-6 text-primary" />
            ) : (
              <Circle className="h-6 w-6 text-muted-foreground hover:text-primary transition-colors" />
            )}
          </button>
          <div className="flex-1">
            <h2 className={`text-xl font-semibold text-foreground ${task.completed ? "line-through" : ""}`}>
              {task.title}
            </h2>
            <div className="flex gap-2 mt-2">
              <span className={`px-2 py-1 rounded-md text-xs font-medium ${priorityColors[task.priority]}`}>
                {task.priority}
              </span>
              <span className="px-2 py-1 rounded-md text-xs font-medium bg-muted text-muted-foreground">
                {task.category}
              </span>
              {task.completed && (
                <span className="px-2 py-1 rounded-md text-xs font-medium bg-primary/10 text-primary">
                  Completed
                </span>
              )}
            </div>
          </div>
        </div>

        <p className="text-muted-foreground">{task.description || "No description provided"}</p>

        <div className="grid grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-muted/50">
            <p className="text-xs text-muted-foreground">Due Date</p>
            <p className="font-medium text-foreground mt-1">{new Date(task.date).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })}</p>
          </div>
          <div className="p-4 rounded-xl bg-muted/50">
            <p className="text-xs text-muted-foreground">Time</p>
            <p className="font-medium text-foreground mt-1">{task.time}</p>
          </div>
        </div>

        {task.reminder && (
          <div className="flex items-center gap-3 p-4 rounded-xl bg-primary/5 border border-primary/10">
            <Bell className="h-5 w-5 text-primary" />
            <div>
              <p className="font-medium text-foreground">Reminder Active</p>
              <p className="text-sm text-muted-foreground">You will be notified when this task is due</p>
            </div>
          </div>
        )}
      </div>

      <Button 
        onClick={handleComplete}
        className="w-full h-12 rounded-2xl bg-gradient-to-r from-primary to-secondary"
      >
        {task.completed ? "Mark as Incomplete" : "Mark as Complete"}
      </Button>
    </div>
  )
}

// Notifications View
function NotificationsView({ 
  tasks,
  onTaskClick 
}: { 
  tasks: Task[]
  onTaskClick: (task: Task) => void 
}) {
  const now = new Date()
  const currentDate = now.toISOString().split("T")[0]
  const currentHour = now.getHours()
  const currentMinute = now.getMinutes()

  // Check if a task is due now (within 1 minute window)
  const isTaskDueNow = (task: Task) => {
    if (task.date !== currentDate) return false
    const [taskHour, taskMinute] = task.time.split(":").map(Number)
    const taskDateTime = new Date(task.date)
    taskDateTime.setHours(taskHour, taskMinute, 0, 0)
    const diffMs = Math.abs(taskDateTime.getTime() - now.getTime())
    return diffMs <= 60000 // Within 1 minute
  }

  // Check if task time has passed
  const isTaskOverdue = (task: Task) => {
    const taskDateTime = new Date(`${task.date}T${task.time}`)
    return taskDateTime.getTime() < now.getTime()
  }

  const upcomingTasks = tasks
    .filter(t => !t.completed && t.reminder)
    .sort((a, b) => new Date(`${a.date}T${a.time}`).getTime() - new Date(`${b.date}T${b.time}`).getTime())

  // Separate due now tasks
  const dueNowTasks = upcomingTasks.filter(isTaskDueNow)
  const otherTasks = upcomingTasks.filter(t => !isTaskDueNow(t))

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold text-foreground">Notifications</h1>

      {/* Due Now Section */}
      {dueNowTasks.length > 0 && (
        <div className="space-y-3">
          <h2 className="text-sm font-semibold text-destructive flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-destructive animate-pulse" />
            Due Now
          </h2>
          {dueNowTasks.map(task => (
            <div 
              key={task.id}
              onClick={() => onTaskClick(task)}
              className="p-4 rounded-2xl bg-destructive/5 border border-destructive/30 hover:border-destructive/50 cursor-pointer transition-all"
            >
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-destructive/10 animate-pulse">
                  <Bell className="h-4 w-4 text-destructive" />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-foreground">{task.title}</p>
                  <p className="text-sm text-destructive mt-1">
                    Task is due now! - {task.time}
                  </p>
                </div>
                <span className={`px-2 py-1 rounded-md text-xs font-medium ${
                  task.priority === "high" ? "text-destructive bg-destructive/10" :
                  task.priority === "medium" ? "text-warning bg-warning/10" :
                  "text-muted-foreground bg-muted"
                }`}>
                  {task.priority}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Upcoming Section */}
      {upcomingTasks.length === 0 ? (
        <div className="text-center py-12 rounded-2xl border border-dashed border-border">
          <Bell className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <p className="text-muted-foreground">No upcoming reminders</p>
          <p className="text-sm text-muted-foreground">Tasks with reminders will appear here</p>
        </div>
      ) : otherTasks.length > 0 ? (
        <div className="space-y-3">
          <h2 className="text-sm font-semibold text-muted-foreground">Upcoming</h2>
          {otherTasks.map(task => {
            const overdue = isTaskOverdue(task)
            return (
              <div 
                key={task.id}
                onClick={() => onTaskClick(task)}
                className={`p-4 rounded-2xl bg-card border cursor-pointer transition-all ${
                  overdue 
                    ? "border-warning/30 bg-warning/5 hover:border-warning/50" 
                    : "border-border hover:border-primary/30"
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className={`p-2 rounded-lg ${overdue ? "bg-warning/10" : "bg-primary/10"}`}>
                    <Bell className={`h-4 w-4 ${overdue ? "text-warning" : "text-primary"}`} />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-foreground">{task.title}</p>
                    <p className={`text-sm mt-1 ${overdue ? "text-warning" : "text-muted-foreground"}`}>
                      {overdue ? "Overdue - " : ""}
                      {new Date(task.date).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })} at {task.time}
                    </p>
                  </div>
                  <span className={`px-2 py-1 rounded-md text-xs font-medium ${
                    task.priority === "high" ? "text-destructive bg-destructive/10" :
                    task.priority === "medium" ? "text-warning bg-warning/10" :
                    "text-muted-foreground bg-muted"
                  }`}>
                    {task.priority}
                  </span>
                </div>
              </div>
            )
          })}
        </div>
      ) : null}
    </div>
  )
}

// Sign Up Screen
function SignUpScreen({ 
  onSignUp, 
  onSwitchToLogin 
}: { 
  onSignUp: (name: string) => void
  onSwitchToLogin: () => void 
}) {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    
    if (!name.trim()) {
      setError("Please enter your name")
      return
    }
    if (!email.trim()) {
      setError("Please enter your email")
      return
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters")
      return
    }
    if (password !== confirmPassword) {
      setError("Passwords do not match")
      return
    }
    
    onSignUp(name)
  }

  return (
    <div className="space-y-6">
      <div className="text-center">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center mx-auto mb-4">
          <CheckSquare className="h-8 w-8 text-primary-foreground" />
        </div>
        <h1 className="text-2xl font-bold text-foreground">Create Account</h1>
        <p className="text-muted-foreground mt-1">Join TaskFlow and boost your productivity</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">Full Name</label>
          <div className="relative">
            <User className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name"
              className="w-full pl-12 pr-4 py-4 rounded-2xl bg-muted/50 text-foreground placeholder:text-muted-foreground border border-border focus:border-primary outline-none transition-colors"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">Email</label>
          <div className="relative">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="w-full pl-12 pr-4 py-4 rounded-2xl bg-muted/50 text-foreground placeholder:text-muted-foreground border border-border focus:border-primary outline-none transition-colors"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">Password</label>
          <div className="relative">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <input
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Create password"
              className="w-full pl-12 pr-12 py-4 rounded-2xl bg-muted/50 text-foreground placeholder:text-muted-foreground border border-border focus:border-primary outline-none transition-colors"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2"
            >
              {showPassword ? (
                <EyeOff className="h-5 w-5 text-muted-foreground" />
              ) : (
                <Eye className="h-5 w-5 text-muted-foreground" />
              )}
            </button>
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">Confirm Password</label>
          <div className="relative">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <input
              type={showPassword ? "text" : "password"}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Confirm password"
              className="w-full pl-12 pr-4 py-4 rounded-2xl bg-muted/50 text-foreground placeholder:text-muted-foreground border border-border focus:border-primary outline-none transition-colors"
            />
          </div>
        </div>

        {error && (
          <p className="text-sm text-destructive">{error}</p>
        )}

        <Button type="submit" className="w-full h-14 rounded-2xl bg-gradient-to-r from-primary to-secondary text-lg">
          Sign Up
        </Button>
      </form>

      <p className="text-center text-muted-foreground">
        Already have an account?{" "}
        <button onClick={onSwitchToLogin} className="text-primary font-medium hover:underline">
          Log In
        </button>
      </p>
    </div>
  )
}

// Login Screen
function LoginScreen({ 
  onLogin, 
  onSwitchToSignUp 
}: { 
  onLogin: (name: string) => void
  onSwitchToSignUp: () => void 
}) {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    
    if (!email.trim()) {
      setError("Please enter your email")
      return
    }
    if (!password) {
      setError("Please enter your password")
      return
    }
    
    const name = email.split("@")[0]
    onLogin(name)
  }

  return (
    <div className="space-y-6">
      <div className="text-center">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center mx-auto mb-4">
          <CheckSquare className="h-8 w-8 text-primary-foreground" />
        </div>
        <h1 className="text-2xl font-bold text-foreground">Welcome Back</h1>
        <p className="text-muted-foreground mt-1">Log in to continue with TaskFlow</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">Email</label>
          <div className="relative">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="w-full pl-12 pr-4 py-4 rounded-2xl bg-muted/50 text-foreground placeholder:text-muted-foreground border border-border focus:border-primary outline-none transition-colors"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">Password</label>
          <div className="relative">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <input
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="w-full pl-12 pr-12 py-4 rounded-2xl bg-muted/50 text-foreground placeholder:text-muted-foreground border border-border focus:border-primary outline-none transition-colors"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2"
            >
              {showPassword ? (
                <EyeOff className="h-5 w-5 text-muted-foreground" />
              ) : (
                <Eye className="h-5 w-5 text-muted-foreground" />
              )}
            </button>
          </div>
        </div>

        <div className="flex justify-end">
          <button type="button" className="text-sm text-primary hover:underline">
            Forgot password?
          </button>
        </div>

        {error && (
          <p className="text-sm text-destructive">{error}</p>
        )}

        <Button type="submit" className="w-full h-14 rounded-2xl bg-gradient-to-r from-primary to-secondary text-lg">
          Log In
        </Button>
      </form>

      <p className="text-center text-muted-foreground">
        {"Don't have an account?"}{" "}
        <button onClick={onSwitchToSignUp} className="text-primary font-medium hover:underline">
          Sign Up
        </button>
      </p>
    </div>
  )
}

// Settings View
function SettingsView({ 
  userName, 
  darkMode,
  onToggleDarkMode,
  onLogout 
}: { 
  userName: string
  darkMode: boolean
  onToggleDarkMode: () => void
  onLogout: () => void 
}) {
  const [notifications, setNotifications] = useState(true)
  const [sound, setSound] = useState(true)

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold text-foreground">Settings</h1>

      {/* Profile Section */}
      <div className="bg-card rounded-2xl border border-border p-6">
        <h2 className="font-semibold text-foreground mb-4">Profile</h2>
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
            <span className="text-2xl font-bold text-primary-foreground">
              {userName ? userName.charAt(0).toUpperCase() : "U"}
            </span>
          </div>
          <div>
            <p className="font-medium text-foreground text-lg">{userName || "User"}</p>
            <p className="text-sm text-muted-foreground">Personal Account</p>
          </div>
        </div>
      </div>

      {/* Preferences Section */}
      <div className="bg-card rounded-2xl border border-border p-6 space-y-4">
        <h2 className="font-semibold text-foreground">Preferences</h2>
        
        <div className="flex items-center justify-between py-3">
          <div className="flex items-center gap-3">
            {darkMode ? <Moon className="h-5 w-5 text-muted-foreground" /> : <Sun className="h-5 w-5 text-muted-foreground" />}
            <div>
              <p className="font-medium text-foreground">Dark Mode</p>
              <p className="text-sm text-muted-foreground">Switch between light and dark theme</p>
            </div>
          </div>
          <button
            onClick={onToggleDarkMode}
            className={`w-12 h-6 rounded-full transition-colors relative ${
              darkMode ? "bg-primary" : "bg-muted"
            }`}
          >
            <span 
              className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${
                darkMode ? "left-7" : "left-1"
              }`} 
            />
          </button>
        </div>

        <div className="flex items-center justify-between py-3 border-t border-border">
          <div className="flex items-center gap-3">
            <Bell className="h-5 w-5 text-muted-foreground" />
            <div>
              <p className="font-medium text-foreground">Notifications</p>
              <p className="text-sm text-muted-foreground">Receive task reminders</p>
            </div>
          </div>
          <button
            onClick={() => setNotifications(!notifications)}
            className={`w-12 h-6 rounded-full transition-colors relative ${
              notifications ? "bg-primary" : "bg-muted"
            }`}
          >
            <span 
              className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${
                notifications ? "left-7" : "left-1"
              }`} 
            />
          </button>
        </div>

        <div className="flex items-center justify-between py-3 border-t border-border">
          <div className="flex items-center gap-3">
            <Volume2 className="h-5 w-5 text-muted-foreground" />
            <div>
              <p className="font-medium text-foreground">Sound</p>
              <p className="text-sm text-muted-foreground">Play sound for notifications</p>
            </div>
          </div>
          <button
            onClick={() => setSound(!sound)}
            className={`w-12 h-6 rounded-full transition-colors relative ${
              sound ? "bg-primary" : "bg-muted"
            }`}
          >
            <span 
              className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${
                sound ? "left-7" : "left-1"
              }`} 
            />
          </button>
        </div>

        <div className="flex items-center justify-between py-3 border-t border-border">
          <div className="flex items-center gap-3">
            <Globe className="h-5 w-5 text-muted-foreground" />
            <div>
              <p className="font-medium text-foreground">Language</p>
              <p className="text-sm text-muted-foreground">English (US)</p>
            </div>
          </div>
          <ChevronRight className="h-5 w-5 text-muted-foreground" />
        </div>
      </div>

      {/* Logout */}
      <Button 
        onClick={onLogout}
        variant="outline" 
        className="w-full h-12 rounded-2xl border-destructive text-destructive hover:bg-destructive/10"
      >
        <LogOut className="h-5 w-5 mr-2" />
        Log Out
      </Button>
    </div>
  )
}
