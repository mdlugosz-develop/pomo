import { useSortable } from "@dnd-kit/sortable"
import { CSS } from "@dnd-kit/utilities"
import { cn } from "@/lib/utils"
import { Task } from "@/lib/types"
import { GripVertical } from "lucide-react"
import { TaskPriority } from "./task-priority"

interface TaskItemProps {
  task: Task
  onDelete: (id: string) => void
  onStatusToggle: (id: string, status: string) => void
  onPriorityChange: (id: string, priority: 'low' | 'medium' | 'high') => void
}

export function TaskItem({ 
  task, 
  onDelete, 
  onStatusToggle,
  onPriorityChange 
}: TaskItemProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: task.id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={cn(
        "group p-3 rounded-md border transition-colors",
        task.status === 'completed' 
          ? "bg-muted/50 border-border" 
          : "hover:border-foreground/20",
        isDragging && "shadow-lg",
      )}
    >
      <div className="flex items-start gap-3">
        <button
          className="mt-1 opacity-0 group-hover:opacity-40 hover:opacity-100 [@media(hover:none)]:opacity-40 touch-none"
          aria-label="Drag to reorder"
          {...attributes}
          {...listeners}
        >
          <GripVertical className="h-4 w-4" />
        </button>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <h3
              onClick={() => onStatusToggle(task.id, task.status)}
              className={cn(
                "text-sm font-medium cursor-pointer",
                task.status === 'completed' 
                  ? "text-muted-foreground/70 line-through" 
                  : "text-foreground"
              )}
            >
              {task.title}
            </h3>
            <TaskPriority
              priority={task.priority || 'medium'}
              onPriorityChange={(priority) => onPriorityChange(task.id, priority)}
            />
            {task.due_date && (
              <span className={cn(
                "text-xs",
                task.status === 'completed' 
                  ? "text-muted-foreground/70" 
                  : "text-muted-foreground"
              )}>
                Due: {new Date(task.due_date).toLocaleDateString()}
              </span>
            )}
          </div>
          {task.description && (
            <p className={cn(
              "text-sm mt-1",
              task.status === 'completed' 
                ? "text-muted-foreground/70 line-through" 
                : "text-muted-foreground"
            )}>
              {task.description}
            </p>
          )}
        </div>
        <button
          onClick={() => onDelete(task.id)}
          className="-mr-1 -mt-1 grid h-7 w-7 shrink-0 place-items-center rounded text-lg leading-none text-muted-foreground/70 hover:text-muted-foreground"
          aria-label={`Delete task ${task.title}`}
        >
          ×
        </button>
      </div>
    </div>
  )
} 