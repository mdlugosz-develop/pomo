'use client'

import { useWorkspace } from '@/contexts/workspace-context'
import { cn } from '@/lib/utils'
import { CreateWorkspaceDialog } from './create-workspace-dialog'
import { Trash2 } from 'lucide-react'

export function Workspaces() {
  const { workspaces, currentWorkspace, setCurrentWorkspace, deleteWorkspace } = useWorkspace()

  const handleDelete = async (e: React.MouseEvent, workspaceId: string, name: string) => {
    e.stopPropagation()
    if (confirm(`Delete "${name}" and all of its tasks? This cannot be undone.`)) {
      try {
        await deleteWorkspace(workspaceId)
      } catch (error) {
        console.error('Failed to delete workspace:', error)
      }
    }
  }

  return (
    <div className="mt-8">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-sm font-medium">Workspaces</h2>
        <CreateWorkspaceDialog />
      </div>
      <div className="space-y-1">
        {workspaces.length === 0 ? (
          <p className="text-sm text-muted-foreground text-center py-2">
            No workspaces yet
          </p>
        ) : (
          workspaces.map((workspace) => (
            <div
              key={workspace.id}
              className={cn(
                "group flex items-center justify-between px-3 py-1.5 md:py-2 text-sm rounded-md hover:bg-accent transition-colors",
                currentWorkspace?.id === workspace.id && "bg-accent font-medium"
              )}
            >
              <button
                className="flex-1 text-left"
                onClick={() => setCurrentWorkspace(workspace)}
              >
                {workspace.name}
              </button>
              <button
                onClick={(e) => handleDelete(e, workspace.id, workspace.name)}
                aria-label={`Delete workspace ${workspace.name}`}
                className="opacity-0 group-hover:opacity-100 [@media(hover:none)]:opacity-60 hover:text-red-600 p-1 rounded-md hover:bg-red-50 dark:hover:text-red-400 dark:hover:bg-red-400/10 transition-opacity"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  )
} 