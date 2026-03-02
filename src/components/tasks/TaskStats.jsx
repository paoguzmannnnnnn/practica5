import { isOverdue } from '../../utils/dateHelpers';

export default function TaskStats({ tasks }) {

    const total = tasks.length;

    const completed = tasks.filter(t => t.completed).length;

    const pending = tasks.filter(t => !t.completed).length;

    const overdue = tasks.filter(
        t => !t.completed && isOverdue(t.dueDate)
    ).length;

    const percentage = total > 0
        ? Math.round((completed / total) * 100)
        : 0;

    return (
        <div className="card mb-6 grid grid-cols-2 md:grid-cols-5 gap-4 text-center">


            <div>
                <p className="text-2xl font-bold">{total}</p>
                <p className="text-sm text-gray-600">Total de tareas</p>
            </div>

          
            <div>
                <p className="text-2xl font-bold text-green-600">{completed}</p>
                <p className="text-sm text-gray-600">Tareas completadas</p>
            </div>

        
            <div>
                <p className="text-2xl font-bold text-yellow-600">{pending}</p>
                <p className="text-sm text-gray-600">Tareas pendientes</p>
            </div>

          
            <div>
                <p className="text-2xl font-bold text-red-600">{overdue}</p>
                <p className="text-sm text-gray-600">Tareas vencidas</p>
            </div>

            <div>
                <p className="text-2xl font-bold">{percentage}%</p>
                <p className="text-sm text-gray-600">Progreso</p>
            </div>

        </div>
    );
}