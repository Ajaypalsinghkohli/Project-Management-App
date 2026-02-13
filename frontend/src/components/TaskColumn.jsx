import React from 'react';
import { useDrop } from 'react-dnd';
import TaskCard from './TaskCard';

const TaskColumn = ({ tasks, status, title, onStatusChange, onDeleteTask, onEditTask }) => {

  const [{ isOver }, drop] = useDrop({
    accept: 'TASK',
    drop: (item) => {
      onStatusChange(item.id, status);
    },
    collect: (monitor) => ({
      isOver: !!monitor.isOver(),
    }),
  });

  const getStatusColor = () => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 border-yellow-200';
      case 'in-progress':
        return 'bg-blue-100 border-blue-200';
      case 'completed':
        return 'bg-green-100 border-green-200';
      default:
        return 'bg-gray-100 border-gray-200';
    }
  };

  return (
    <div
      ref={drop}
      className={`flex flex-col h-full min-h-[500px] border-2 rounded-lg p-4 ${isOver ? 'border-blue-400 bg-blue-50' : 'border-gray-200'
        } ${getStatusColor()}`}
    >
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-semibold text-gray-900">{title}</h3>
        <span className="bg-white px-2 py-1 rounded-full text-xs font-medium text-gray-700">
          {tasks.length}
        </span>
      </div>

      <div className="space-y-3 overflow-y-auto flex-1">
        {tasks.map((task) => (
          <TaskCard
            key={task._id}
            task={task}
            onDelete={onDeleteTask}
            onEditTask={onEditTask}
          />
        ))}
        {tasks.length === 0 && (
          <div className="text-center py-8 text-gray-500 text-sm border-2 border-dashed border-gray-300 rounded-lg">
            No tasks yet
          </div>
        )}
      </div>
    </div>
  );
};

export default TaskColumn;