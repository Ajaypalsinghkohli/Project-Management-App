import React from 'react';
import { useDrag } from 'react-dnd';
import { FaTrash, FaEdit } from 'react-icons/fa';

const TaskCard = ({ task, onDelete, onEditTask }) => {
  const [{ isDragging }, drag] = useDrag({
    type: 'TASK',
    item: { id: task._id },
    collect: (monitor) => ({
      isDragging: !!monitor.isDragging(),
    }),
  });

  const getPriorityColor = () => {
    switch (task.priority) {
      case 'high':
        return 'text-red-600 bg-red-100';
      case 'medium':
        return 'text-yellow-600 bg-yellow-100';
      case 'low':
        return 'text-green-600 bg-green-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  return (
    <div
      ref={drag}
      className={`bg-white rounded-lg shadow-sm p-4 cursor-move transition-all ${isDragging ? 'opacity-50 rotate-2 scale-95' : 'hover:shadow-md'
        }`}
    >
      <div className="flex justify-between items-start mb-2">
        <h4 className="font-medium text-gray-900">{task.title}</h4>
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor()}`}>
          {task.priority}
        </span>
      </div>

      {task.description && (
        <p className="text-sm text-gray-600 mb-3">{task.description}</p>
      )}

      <div className="flex justify-between items-center text-xs text-gray-500">
        <div>
          {task.dueDate && (
            <span>Due: {new Date(task.dueDate).toLocaleDateString()}</span>
          )}
        </div>
        <div className="flex space-x-2">
          <button

            onClick={() => onEditTask(task)}
            className="p-1 hover:text-blue-600 transition"
          >
            <FaEdit size={14} />
          </button>
          <button
            onClick={() => onDelete(task._id)}
            className="p-1 hover:text-red-600 transition"
          >
            <FaTrash size={14} />
          </button>
        </div>
      </div>

      {task.assignedTo && (
        <div className="mt-3 pt-3 border-t border-gray-100">
          <span className="text-xs text-gray-500">
            Assigned to: {task.assignedTo.name}
          </span>
        </div>
      )}
    </div>
  );
};

export default TaskCard;