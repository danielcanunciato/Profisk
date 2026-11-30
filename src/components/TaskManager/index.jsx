import "./index.css"

import { useState, useEffect } from "react";
import TaskTemplate from "./TaskTemplate";

export default function TaskManager({
        data,

        onLogout,

        onTaskUpdate,
        onTaskCreate,
        onTaskDelete,

        onSingleTaskUpdate,

    }){

    const [taskData, setTaskData] = useState({title:"", desc:""});
    const [error, setError] = useState("");

    const updateData = (data, whatdata) => {
        if (!whatdata) return;

        if (whatdata === "title") {
            setTaskData((prev)=>({
                ...prev, title: data
            }));
        }

        if (whatdata === "desc") {
            setTaskData((prev)=>({
                ...prev, desc: data
            }))
        }
    }

    const onConclude = (taskid) => {
        const updatedTasks = data.tasks.map((task)=>
            task.id===taskid ? {...task, finished:!task.finished} : task
        )

        onTaskUpdate(updatedTasks);
    };

    const onCreate = (e) => {
        e.preventDefault();

        if (taskData.title.trim() === "" || taskData.desc.trim() === "") return setError("ERROR: MISSING TITLE OR DESCRIPTION");

        const newTaskData = {
            id: data.tasks.length,
            title: taskData.title,
            desc: taskData.desc,
            finished: false,
        }

        onTaskCreate(newTaskData)
        setTaskData({title:"",desc:""})
    }

    useEffect(() => {
    if (!error) return;
        const timer = setTimeout(() => setError(""), 3000);
        return () => clearTimeout(timer);
    }, [error]);

    return (
        <>
        
            <main className="taskmanager">
                <h1>PROFISK TASK MANAGER</h1>

                {/* USER INFORMATION */}
                <header className="main-info">

                    <img src={data.profile.icon} alt="profile icon taskmanager" className="profile-icon-tasks" />

                    <div className="info-items">
                        <p><b>{data.profile.username}</b></p>
                        <p><b>TASKS:</b> {data.tasks.length}</p>
                    </div>

                    <button onClick={onLogout} className="sign-off">Switch Profile</button>
                </header>

                {/* CREATE NEW TASK */}
                <h1 className="create-task-title">CREATE NEW TASK</h1>

                {error && <p className="error-labeling">{error}</p>}

                <section className="task-creator">


                    <form onSubmit={(e) => { onCreate(e) }} className="task-create">
                        <div className="input-group">
                            <label htmlFor="task-title" className="task-title-label">Title</label>
                            <textarea 
                                id="task-title"
                                className="task-title" 
                                maxLength={20}
                                placeholder=" "
                                onChange={(e) => { updateData(e.target.value, "title") }}
                                value={taskData.title}
                            />
                        </div>

                        <div className="input-group">
                            <label htmlFor="task-desc" className="task-desc-label">Description</label>
                            <textarea 
                                id="task-desc"
                                className="task-desc"
                                maxLength={30}
                                placeholder=" "
                                onChange={(e) => { updateData(e.target.value, "desc") }}
                                value={taskData.desc}
                            />
                        </div>

                        <button className="submit">Create Task</button>
                    </form>
                </section>

                {/* TASK LIST */}
                <h1 className="create-task-title">TASKS</h1>
                <section className="tasklist">

                    {
                        data.tasks.length > 0 ? (
                            data.tasks.map((v) => (
                                <TaskTemplate 
                                    key={v.id}
                                    item={v}

                                    onConclude={onConclude}
                                    onDelete={onTaskDelete}
                                    onEdit={onSingleTaskUpdate}
                                />
                            ))
                        ) : (
                            <h1>No tasks available</h1>
                        )
                    }

                </section>

            </main>
        
        </>
    )
}