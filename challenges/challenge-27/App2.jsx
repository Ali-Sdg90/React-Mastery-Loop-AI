import { useEffect, useState } from "react";

const App = () => {
    const [projects, setProjects] = useState([
        {
            id: 1,
            name: "Portfolio",
            tasks: [
                { id: 101, title: "Design", done: true },
                { id: 102, title: "Development", done: false },
            ],
        },
        {
            id: 2,
            name: "Dashboard",
            tasks: [
                { id: 201, title: "API Integration", done: false },
                { id: 202, title: "Testing", done: true },
            ],
        },
    ]);

    useEffect(() => {
        console.log(projects);
    }, [projects]);

    const toggleTask = (projectId, taskId) => {
        setProjects((perv) => {
            return perv.map((item) => {
                if (projectId === item.id) {
                    return {
                        ...item,
                        tasks: item.tasks.map((task) => {
                            if (taskId === task.id) {
                                return {
                                    ...task,
                                    done: !task.done,
                                };
                            } else {
                                return task;
                            }
                        }),
                    };
                } else {
                    return item;
                }
            });
        });
    }; //3.55s

    const moveTask = (fromProjectId, toProjectId, taskId) => {
        setProjects((perv) => {
            const selectedTask = perv
                .find((item) => item?.id === fromProjectId)
                ?.tasks.find((item) => item?.id === taskId);

            if (
                !selectedTask ||
                fromProjectId === toProjectId ||
                !perv.some((item) => item.id === toProjectId)
            ) {
                return perv;
            }

            return perv.map((item) => {
                if (fromProjectId === item.id) {
                    return {
                        ...item,
                        tasks: item.tasks.filter((task) => {
                            return task.id !== taskId;
                        }),
                    };
                } else if (toProjectId === item.id) {
                    return {
                        ...item,
                        tasks: [...item.tasks, selectedTask],
                    };
                } else {
                    return item;
                }
            });
        });
    }; //10:44

    return (
        <>
            <button onClick={() => toggleTask(1, 102)}>toggleTask</button>
            <button onClick={() => moveTask(1, 2, 102)}>moveTask</button>
        </>
    );
};

export default App;
