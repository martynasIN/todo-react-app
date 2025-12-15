import { useState } from "react";
import Task from "../task/Task";
import NewTask from "../newTask/NewTask";
import tasksData from "../../tasksData";

const Tasks = () => {
  const [tasks, setTasks] = useState(tasksData);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [filterDate, setFilterDate] = useState("");

  const handleAddTask = (taskData) => {
    const taskWithId = { id: Date.now(), ...taskData };
    setTasks((prev) => [taskWithId, ...prev]);
    setIsFormOpen(false);
  };

  const handleDeleteTask = (id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  const filteredTasks = filterDate
    ? tasks.filter((task) => task.date === filterDate)
    : tasks;

  return (
    <main>
      {!isFormOpen && (
        <button
          className="btn btn-primary mb-3"
          type="button"
          onClick={() => setIsFormOpen(true)}
        >
          Nauja užduotis
        </button>
      )}

      {isFormOpen && (
        <NewTask
          onSave={handleAddTask}
          onCancel={() => setIsFormOpen(false)}
        />
      )}

      <div className="card card-body mb-3">
        <div className="row g-2 align-items-end">
          <div className="col-auto">
            <label className="form-label mb-1" htmlFor="filterDate">
              Filtruoti pagal datą
            </label>
            <input
              id="filterDate"
              type="date"
              className="form-control"
              value={filterDate}
              onChange={(e) => setFilterDate(e.target.value)}
            />
          </div>
          <div className="col-auto">
            <button
              type="button"
              className="btn btn-outline-secondary"
              onClick={() => setFilterDate("")}
            >
              Rodyti visas
            </button>
          </div>
        </div>
      </div>

      <ul className="list-group">
        {filteredTasks.map((task) => (
          <Task
            key={task.id}
            title={task.title}
            date={task.date}
            onDelete={() => handleDeleteTask(task.id)}
          />
        ))}
      </ul>
    </main>
  );
};

export default Tasks;