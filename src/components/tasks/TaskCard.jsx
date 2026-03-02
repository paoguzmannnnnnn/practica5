import { Link } from 'react-router-dom'
import { updateTask, deleteTask } from '../../services/taskService'
import { CATEGORIES } from '../../utils/constants'
import { getDueDateLabel, isOverdue } from '../../utils/dateHelpers'
import toast from 'react-hot-toast';

export default function TaskCard({ task }) {

  const category = CATEGORIES.find(c => c.id === task.category)

  const handleToggleComplete = async (e) => {
    e.preventDefault()

    try {
      const result = await updateTask(task.id, {
        completed: !task.completed
      })

      if (result.success) {
        toast.success(
          !task.completed
            ? 'Tarea marcada como completada'
            : 'Tarea marcada como pendiente'
        )
      } else {
        toast.error('Error al actualizar la tarea ')
      }

    } catch (error) {
      toast.error('Error al actualizar la tarea ')
      console.error(error)
    }
  }

  const handleDelete = async (e) => {
    e.preventDefault()

    const confirmDelete = window.confirm('¿Estás segura de eliminar esta tarea?')
    if (!confirmDelete) return

    try {
      const result = await deleteTask(task.id)

      if (result.success) {
        toast.success('Tarea eliminada correctamente ')
      } else {
        toast.error('Error al eliminar la tarea ')
      }

    } catch (error) {
      toast.error('Error al eliminar la tarea ')
      console.error(error)
    }
  }

  const overdue = isOverdue(task.dueDate)

  return (
    <Link to={`/tasks/${task.id}`} className="block">
      <div
        className={`card hover:shadow-lg transition-shadow 
          ${task.completed ? 'opacity-60' : ''} 
          ${overdue ? 'border border-red-500' : ''}`}
      >

        {/* Título */}
        <h3 className="text-lg font-semibold mb-1">
          {task.title}
        </h3>

        {/* Descripción */}
        {task.description && (
          <p className="text-sm text-gray-600 mb-2">
            {task.description}
          </p>
        )}

        {/* Categoría + Fecha */}
        <div className="flex justify-between items-center mb-3">

          {/* Categoría */}
          {category && (
            <span
              className={`px-2 py-1 rounded text-xs font-medium 
                bg-${category.color}-100 
                text-${category.color}-800`}
            >
              {category.label}
            </span>
          )}

          {/* Fecha */}
          <span className="text-xs text-gray-500">
            {getDueDateLabel(task.dueDate)}
          </span>
        </div>

        {/* Estado */}
        <p className="text-sm mb-3">
          {task.completed ? 'Completada' : 'Pendiente'}
        </p>

        {/* Botones */}
        <div className="flex gap-2">

          <button
            onClick={handleToggleComplete}
            className="btn-secondary text-xs"
          >
            {task.completed ? 'Marcar pendiente' : 'Marcar completada'}
          </button>

          <button
            onClick={handleDelete}
            className="btn-danger text-xs"
          >
            Eliminar
          </button>

        </div>

      </div>
    </Link>
  )
}