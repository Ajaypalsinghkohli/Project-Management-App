import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import TaskColumn from '../components/TaskColumn';
import { useDrag, useDrop } from 'react-dnd';
import API from '../services/api';

const ProjectDetail = () => {
  const { id } = useParams();
  const [project, setProject] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showTaskModal, setShowTaskModal] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    priority: 'medium',
    dueDate: '',
    assignedTo: ''
  });
  const [deleteTaskId, setDeleteTaskId] = useState(null);


  useEffect(() => {
    fetchProjectDetails();
  }, [id]);

  const fetchProjectDetails = async () => {
    try {
      const [projectRes, tasksRes] = await Promise.all([
        API.get(`/api/projects/${id}`),
        API.get(`/api/tasks/project/${id}`)
      ]);

      // ✅ FIXED
      setProject(projectRes.data.data);
      setTasks(tasksRes.data.data);

    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to fetch project details');
    } finally {
      setLoading(false);
    }
  };


  const handleTaskSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingTask) {
        // 🔹 UPDATE TASK
        const { data } = await API.patch(`/api/tasks/${editingTask._id}`, {
          ...formData
        });

        setTasks(prev =>
          prev.map(task =>
            task._id === editingTask._id ? data.data : task
          )
        );

        toast.success(data.message || 'Task updated successfully');

      } else {
        // 🔹 CREATE TASK
        const { data } = await API.post('/api/tasks', {
          ...formData,
          project: id
        });

        setTasks(prev => [...prev, data.data]);

        toast.success(data.message || 'Task created successfully');
      }

      setShowTaskModal(false);
      setEditingTask(null);

      setFormData({
        title: '',
        description: '',
        priority: 'medium',
        dueDate: '',
        assignedTo: ''
      });

    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to save task');
    }
  };



  const handleStatusChange = async (taskId, newStatus) => {
    try {
      const { data } = await API.patch(`/api/tasks/${taskId}`, {
        status: newStatus
      });

      // ✅ functional update
      setTasks(prev =>
        prev.map(task =>
          task._id === taskId ? data.data : task
        )
      );

      toast.success(data.message || 'Task status updated');

    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update task status');
    }
  };


  const handleDeleteTask = (taskId) => {
    setDeleteTaskId(taskId);
  };

  const confirmDeleteTask = async () => {
    try {
      const { data } = await API.delete(`/api/tasks/${deleteTaskId}`);

      setTasks(prev => prev.filter(task => task._id !== deleteTaskId));

      toast.success(data.message || 'Task deleted successfully');
      setDeleteTaskId(null);

    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to delete task');
      setDeleteTaskId(null);
    }
  };



  const handleEditTask = (task) => {
    setEditingTask(task);
    setFormData({
      title: task.title,
      description: task.description || '',
      priority: task.priority,
      dueDate: task.dueDate ? task.dueDate.split('T')[0] : '',
      assignedTo: task.assignedTo?._id || ''
    });
    setShowTaskModal(true);
  };


  const columns = {
    'pending': 'Pending',
    'in-progress': 'In Progress',
    'completed': 'Completed'
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">Loading project details...</div>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">Project not found</div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">{project.name}</h1>
        <p className="text-gray-600 mt-2">{project.description}</p>
      </div>

      <div className="mb-6 flex justify-between items-center">
        <h2 className="text-xl font-semibold">Tasks</h2>
        <button
          onClick={() => setShowTaskModal(true)}
          className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
        >
          Add Task
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {Object.entries(columns).map(([status, label]) => (
          <TaskColumn
            key={status}
            status={status}
            title={label}
            tasks={tasks.filter(task => task.status === status)}
            onStatusChange={handleStatusChange}
            onDeleteTask={handleDeleteTask}
            onEditTask={handleEditTask}
          />
        ))}
      </div>

      {/* Create Task Modal */}
      {showTaskModal && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
            <h3 className="text-lg font-medium text-gray-900 mb-4">
              {editingTask ? 'Edit Task' : 'Create New Task'}
            </h3>

            <form onSubmit={handleTaskSubmit}>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Title
                </label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-md"
                />
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  rows="3"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md"
                ></textarea>
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Priority
                </label>
                <select
                  name="priority"
                  value={formData.priority}
                  onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md"
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </select>
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Due Date
                </label>
                <input
                  type="date"
                  name="dueDate"
                  value={formData.dueDate}
                  onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md"
                />
              </div>
              <div className="flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => setShowTaskModal(false)}
                  className="px-4 py-2 bg-gray-300 text-gray-700 rounded-md hover:bg-gray-400"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                >
                  {editingTask ? 'Update' : 'Create'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteTaskId && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-md shadow-lg p-6 w-96">
            <h3 className="text-lg font-semibold mb-4">
              Confirm Delete
            </h3>
            <p className="text-gray-600 mb-6">
              Are you sure you want to delete this task?
            </p>

            <div className="flex justify-end space-x-3">
              <button
                onClick={() => setDeleteTaskId(null)}
                className="px-4 py-2 bg-gray-300 rounded-md hover:bg-gray-400"
              >
                Cancel
              </button>
              <button
                onClick={confirmDeleteTask}
                className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default ProjectDetail;