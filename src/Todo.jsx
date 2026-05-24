import React, { useEffect, useState } from "react";
import BgDesktopDark from "./assets/bg-desktop-dark.jpg";
import BgDesktopLight from "./assets/bg-desktop-light.jpg";
import BgMobileDark from "./assets/bg-mobile-dark.jpg";
import BgMobileLight from "./assets/bg-mobile-light.jpg";
import iconCheck from "./assets/icon-check.svg";
import iconCross from "./assets/icon-cross.svg";
import iconMoon from "./assets/icon-moon.svg";
import iconSun from "./assets/icon-sun.svg";
import { Reorder, AnimatePresence } from "framer-motion";

const Todo = () => {
  const [tasks, setTasks] = useState([]);
  const [newTasks, setNewTasks] = useState("");
  const [filter, setFilter] = useState("all");
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem("theme");
    const prefersDark = window.matchMedia(
      "(prefers-color-scheme: dark)",
    ).matches;

    return saved || (prefersDark ? "dark" : "light");
  });

  const [isDesktop, setIsDesktop] = useState(
    window.matchMedia("(min-width: 768px)").matches,
  );

  useEffect(() => {
    const media = window.matchMedia("(min-width: 768px)");

    const handleChange = (e) => {
      setIsDesktop(e.matches);
    };

    media.addEventListener("change", handleChange);

    return () => media.removeEventListener("change", handleChange);
  }, []);

  const bg =
    theme === "dark"
      ? isDesktop
        ? BgDesktopDark
        : BgMobileDark
      : isDesktop
        ? BgDesktopLight
        : BgMobileLight;
  const themeIcon = theme === "dark" ? iconSun : iconMoon;
  useEffect(() => {
    localStorage.setItem("theme", theme);
  }, [theme]);
  useEffect(() => {
    document.documentElement.className = theme;
  }, [theme]);

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && newTasks.trim() !== "") {
      const newTodo = {
        id: Date.now(),
        taskName: newTasks.trim(),
        isDone: false,
      };
      setTasks((prev) => [...prev, newTodo]);
      setNewTasks("");
    }
  };

  const handleTaskDone = (id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, isDone: !task.isDone } : task,
      ),
    );
  };

  const handleDelete = (id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  const handleClearCompleted = () => {
    setTasks((prev) => prev.filter((task) => !task.isDone));
  };

  const filteredTask = tasks.filter((task) => {
    if (filter === "active") return !task.isDone;
    if (filter === "completed") return task.isDone;
    return true;
  });
  const leftItems = tasks.filter((t) => !t.isDone).length;
  return (
    <>
      <div
        className="w-full h-[28vh] sm:h-[35vh] lg:h-[50vh] bg-cover bg-top flex justify-center"
        style={{
          backgroundImage: `url(${bg})`,
        }}
      >
        <div className="py-12 px- flex flex-col w-md md:w-xl">
          <div className="flex justify-between">
            <h1 className="text-3xl font-bold tracking-[0.5rem] text-(--h1) md:text-4xl">
              TODO
            </h1>
            <button
              className=""
              onClick={() =>
                setTheme((t) => (t === "light" ? "dark" : "light"))
              }
            >
              <img src={themeIcon} alt="Dark" />
            </button>
          </div>
          <div className="relative mt-10">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 md:h-6 md:w-6 rounded-full border border-(--text-muted)" />

            <input
              placeholder="Create a new todo"
              value={newTasks}
              onChange={(e) => setNewTasks(e.target.value)}
              onKeyDown={handleKeyDown}
              className="w-full bg-white dark:bg-(--divBg) p-4 pl-12 rounded-md"
              type="text"
            />
          </div>
          <section className="bg-white  dark:bg-(--divBg) mt-6">
            <Reorder.Group
              values={filteredTask}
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
                {filteredTask.map((task) => (
                  <Reorder.Item
                    value={task}
                    className="flex justify-between items-center border-b border-(--border) p-5 text-sm"
                  >
                    <div className="flex gap-3 items-center">
                      <button
                        onClick={() => handleTaskDone(task.id)}
                        className={`w-5 h-5 md:h-6 md:w-6 rounded-full flex items-center justify-center
                         ${
                           task.isDone
                             ? " bg-[linear-gradient(135deg,var(--gradient-start),var(--gradient-end))]"
                             : "border border-(--text-muted)"
                         }`}
                      >
                        {task.isDone ? (
                          <img
                            src={iconCheck}
                            alt="Done"
                            className="w-3 h-3
                       "
                          />
                        ) : (
                          ""
                        )}
                      </button>

                      <div
                        className={`flex items-center gap-3 ${
                          task.isDone ? "line-through text-gray-400" : ""
                        }`}
                      >
                        {task.taskName}
                      </div>
                    </div>
                    <div key={task.id}>
                      <img
                        onClick={() => handleDelete(task.id)}
                        src={iconCross}
                        alt="Delete"
                      />
                    </div>
                  </Reorder.Item>
                ))}
              </AnimatePresence>
            </Reorder.Group>
          </section>
          <div
            className="bg-white  dark:bg-(--divBg) flex justify-between
             items-center text-sm w- text-(--text-muted) p-6 rounded-sm
            overflow-hidden
            "
          >
            <p>{leftItems} items left</p>
            <button onClick={handleClearCompleted}>Clear Completed</button>
          </div>
          <div className="bg-white  dark:bg-(--divBg) text-(--text-muted) font-semibold flex text-center gap-5 justify-center px-4 mt-6 rounded-lg p-4">
            <button
              className={` cursor-pointer  
                 hover:text-(--Navy) transition-colors duration-200
                  ${filter === "all" ? "text-(--primary)" : ""}`}
              onClick={() => setFilter("all")}
            >
              all
            </button>
            <button
              className={` cursor-pointer  
                 hover:text-(--Navy) transition-colors duration-200
                  ${filter === "active" ? "text-(--primary)" : ""}`}
              onClick={() => setFilter("active")}
            >
              active
            </button>
            <button
              className={` cursor-pointer  
                 hover:text-(--Navy) transition-colors duration-200
                  ${filter === "completed" ? "text-(--primary)" : ""}`}
              onClick={() => setFilter("completed")}
            >
              completed
            </button>
          </div>
          <div className="flex justify-center text-(--text-muted) text-sm mt-6">
            <p>Drag and drop to reorder the list</p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Todo;
