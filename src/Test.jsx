import React from "react";
import { Reorder, AnimatePresence } from "framer-motion";
import Moon from "./assets/icon-moon.svg";
import Bgml from "./assets/bg-mobile-light.jpg";

const Todo = () => {
 const [tasks, setTasks] = React.useState([]);

  const [newTask, setNewTask] = React.useState("");
  const [filter, setFilter] = React.useState("all");

  const handleChange = (e) => setNewTask(e.target.value);

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && newTask.trim()) {
      setTasks((prev) => [
        ...prev,
        {
          id: Date.now(),
          taskName: newTask.trim(),
          isDone: false,
        },
      ]);
      setNewTask("");
    }
  };

  const handleDelete = (id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  const handleToggle = (id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, isDone: !task.isDone } : task,
      ),
    );
  };

  const handleClearCompleted = () => {
    setTasks((prev) => prev.filter((task) => !task.isDone));
  };

  const filteredTasks = tasks.filter((task) => {
    if (filter === "active") return !task.isDone;
    if (filter === "completed") return task.isDone;
    return true;
  });

  const activeCount = tasks.filter((task) => !task.isDone).length;

  return (
    <div className="min-h-screen bg-violet-100">
      {/* BACKGROUND */}
      <div
        style={{
          backgroundImage: `url(${Bgml})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          height: "28vh",
        }}
      />

      <div className="-mt-52 flex justify-center">
        <div className="w-full max-w-md px-6">
          {/* HEADER */}
          <header className="flex justify-between items-center mb-8">
            <h1 className="text-white text-3xl font-bold tracking-[10px]">
              TODO
            </h1>
            <img src={Moon} className="w-6 h-6" alt="moon" />
          </header>

          {/* INPUT */}
          <section className="bg-white rounded-md p-4 flex gap-3 shadow">
            <button className="border w-5 h-5 rounded-full" />
            <input
              className="outline-none w-full"
              placeholder="Create a new todo..."
              value={newTask}
              onChange={handleChange}
              onKeyDown={handleKeyDown}
            />
          </section>

          {/* TASK LIST */}
          <main className="mt-4 bg-white rounded-md shadow overflow-hidden">
            <Reorder.Group
              axis="y"
              values={filteredTasks}
              onReorder={(newOrder) => {
                const newIds = newOrder.map((t) => t.id);

                setTasks((prev) => {
                  const map = new Map(prev.map((t) => [t.id, t]));
                  const reordered = newIds.map((id) => map.get(id));
                  const hidden = prev.filter((t) => !newIds.includes(t.id));

                  return [...reordered, ...hidden];
                });
              }}
            >
              <AnimatePresence>
                {filteredTasks.map((task) => (
                  <Reorder.Item
                    key={task.id}
                    value={task}
                    className="flex gap-3 items-center border-b p-4"
                  >
                    {/* COMPLETE BUTTON */}
                    <button
                      onClick={() => handleToggle(task.id)}
                      className={`w-5 h-5 rounded-full border flex items-center justify-center
                        ${
                          task.isDone ? "bg-violet-500 border-violet-500" : ""
                        }`}
                    >
                      {task.isDone && (
                        <span className="text-white text-xs">✓</span>
                      )}
                    </button>

                    {/* TASK TEXT */}
                    <div className="flex justify-between items-center w-full">
                      <p
                        className={
                          task.isDone
                            ? "line-through text-gray-400"
                            : "text-black"
                        }
                      >
                        {task.taskName}
                      </p>

                      {/* DELETE */}
                      <button
                        onClick={() => handleDelete(task.id)}
                        className="text-gray-400 hover:text-black"
                      >
                        X
                      </button>
                    </div>
                  </Reorder.Item>
                ))}
              </AnimatePresence>
            </Reorder.Group>

            {/* FOOTER */}
            <div className="flex justify-between items-center p-4 text-sm text-gray-500">
              <p>{activeCount} items left</p>
              <button onClick={handleClearCompleted}>Clear Completed</button>
            </div>
          </main>

          {/* FILTER */}
          <section className="bg-white rounded-md p-4 flex justify-center gap-4 mt-4 shadow">
            <button
              onClick={() => setFilter("all")}
              className={filter === "all" ? "text-violet-500 font-bold" : ""}
            >
              All
            </button>

            <button
              onClick={() => setFilter("active")}
              className={filter === "active" ? "text-violet-500 font-bold" : ""}
            >
              Active
            </button>

            <button
              onClick={() => setFilter("completed")}
              className={
                filter === "completed" ? "text-violet-500 font-bold" : ""
              }
            >
              Completed
            </button>
          </section>

          {/* DRAG TEXT */}
          <section className="flex justify-center items-center p-6 text-gray-500 text-sm">
            <p>Drag and drop to reorder list</p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Todo;
