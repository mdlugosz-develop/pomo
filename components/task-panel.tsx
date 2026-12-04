'use client'

import { useState, KeyboardEvent } from 'react'
import { useWorkspace } from '@/contexts/workspace-context'
import { Plus, ChevronDown, ChevronRight, X } from 'lucide-react'
import { Input } from './ui/input'
import { TaskItem } from './task-item'
import { drawerClasses } from '@/lib/drawer'
import {
  DndContext,
  DragEndEvent,
  MouseSensor,
  TouchSensor,
  closestCenter,
  useSensor,
  useSensors,
} from '@dnd-kit/core'
import {
  SortableContext,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable'

interface TaskPanelProps {
  /** Mobile only: whether the drawer is open */
  mobileOpen: boolean
  onClose: () => void
}

export function TaskPanel({ mobileOpen, onClose }: TaskPanelProps) {
  const { currentWorkspace, tasks, createTask, updateTask, deleteTask, updateTaskOrder } = useWorkspace()
  const [newTaskTitle, setNewTaskTitle] = useState('')
  const [showCompleted, setShowCompleted] = useState(false)

  // Configure sensors for drag detection
  const sensors = useSensors(
    useSensor(MouseSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
    useSensor(TouchSensor, {
      activationConstraint: {
        delay: 200,
        tolerance: 5,
      },
    })
  )

  const filteredTasks = tasks.filter(task => task.workspace_id === currentWorkspace?.id)

  // Separate active and completed tasks
  const activeTasks = filteredTasks
    .filter(task => task.status !== 'completed')
    .sort((a, b) => {
      if (a.order !== b.order) {
        return (a.order ?? 0) - (b.order ?? 0)
      }
      return new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
    })

  const completedTasks = filteredTasks
    .filter(task => task.status === 'completed')
    .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())

  const handleDragEnd = async (event: DragEndEvent) => {
    const { active, over } = event

    if (over && active.id !== over.id) {
      const oldIndex = activeTasks.findIndex(task => task.id === active.id)
      const newIndex = activeTasks.findIndex(task => task.id === over.id)

      // Create a new array with the updated order
      const reorderedTasks = [...activeTasks]
      const [movedTask] = reorderedTasks.splice(oldIndex, 1)
      reorderedTasks.splice(newIndex, 0, movedTask)

      // Calculate new orders
      const updates = reorderedTasks.map((task, index) => ({
        id: task.id,
        order: index * 1000
      }))

      await updateTaskOrder(updates)
    }
  }

  const handleCreateTask = async () => {
    if (!newTaskTitle.trim()) return
    
    try {
      await createTask({
        title: newTaskTitle.trim(),
        status: 'todo',
        priority: 'medium'
      })
      setNewTaskTitle('')
    } catch (error) {
      console.error('Failed to create task:', error)
    }
  }

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleCreateTask()
    }
  }

  const toggleTaskStatus = async (taskId: string, currentStatus: string) => {
    await updateTask(taskId, { 
      status: currentStatus === 'completed' ? 'todo' : 'completed' 
    })
  }

  const handlePriorityChange = async (taskId: string, priority: 'low' | 'medium' | 'high') => {
    await updateTask(taskId, { priority })
  }

  const TaskList = () => (
    <div className="space-y-4">
      {/* Active Tasks */}
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <SortableContext
          items={activeTasks.map(task => task.id)}
          strategy={verticalListSortingStrategy}
        >
          <div className="space-y-2">
            {activeTasks.map((task) => (
              <TaskItem
                key={task.id}
                task={task}
                onDelete={deleteTask}
                onStatusToggle={toggleTaskStatus}
                onPriorityChange={handlePriorityChange}
              />
            ))}
          </div>
        </SortableContext>
      </DndContext>

      {/* Completed Tasks Section */}
      {completedTasks.length > 0 && (
        <div className="space-y-2">
          <button
            onClick={() => setShowCompleted(!showCompleted)}
            className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
          >
            {showCompleted ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
            Completed ({completedTasks.length})
          </button>
          
          {showCompleted && (
            <div className="space-y-2 pl-2">
              {completedTasks.map((task) => (
                <TaskItem
                  key={task.id}
                  task={task}
                  onDelete={deleteTask}
                  onStatusToggle={toggleTaskStatus}
                  onPriorityChange={handlePriorityChange}
                />
              ))}
            </div>
          )}
        </div>
      )}

      {filteredTasks.length === 0 && (
        <p className="text-sm text-muted-foreground text-center py-4">
          No tasks yet
        </p>
      )}
    </div>
  )

  return (
    <aside className={drawerClasses('right', mobileOpen)} aria-label="Tasks">
        <div className="mb-4">
          <div className="flex items-center justify-between gap-2 mb-4">
            <h2 className="font-medium truncate">
              {currentWorkspace?.name || 'Select a workspace'}
            </h2>
            <button
              type="button"
              onClick={onClose}
              className="md:hidden p-2 -mr-2 rounded-md text-muted-foreground hover:text-foreground hover:bg-accent"
              aria-label="Close tasks"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
          <div className="flex gap-2">
            <Input
              value={newTaskTitle}
              onChange={(e) => setNewTaskTitle(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Add a task..."
              className="flex-1"
            />
            <button
              onClick={handleCreateTask}
              className="p-2 hover:bg-accent rounded disabled:opacity-40"
              disabled={!newTaskTitle.trim()}
              aria-label="Add task"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
        </div>
        <TaskList />
    </aside>
  )
}
