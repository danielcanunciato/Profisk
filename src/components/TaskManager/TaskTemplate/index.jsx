import { useState } from 'react'

export default function TaskTemplate({
    item,

    onConclude,
    onDelete,
    onEdit,

}) {

    const [isEditing, setIsEditing] = useState(false);
    const [isDeleting, setIsDeleting] = useState(false);
    const [editData, setEditData] = useState({title:"",desc:""});

    const onEditData = (datatype, data) => {

        if (datatype==="title"){
            setEditData((prev)=>({
                ...prev, title: data
            }))
        }

        if (datatype==="desc"){
            setEditData((prev)=>({
                ...prev, desc: data
            }))
        }
    }

    const onItemDelete = () => {
        if (isDeleting) return;
        setIsDeleting(true);
    };

    const handleAnimationEnd = (e) => {
        if (isDeleting && e.target === e.currentTarget) {
            onDelete(item.id);
        }
    };

    const onSubmitData = (e) => {
        e.preventDefault();

        onEdit(item.id, editData);
        setIsEditing(false);

    }

    return (
        <div 
            className={`task-template ${isDeleting ? "task-deleting" : ""}`}
            onAnimationEnd={handleAnimationEnd}
        >

                <div className="flex-part">
                    <div className={`task-information ${item.finished && "task-concluded"}`}>
                        <small style={{color: "gray"}}>ID:{item.id}</small>

                        <h1 style={{textAlign: "left", margin: "0 0 8px 16px"}} className="task-title">{item.title}</h1>

                        <p style={{textAlign: "left", margin: "0 0 8px 16px"}} className="task-description">{item.desc}</p>
                    </div>

                    <div className="actions">
                        <button 
                            style={{background: `${item.finished ? "red" : "rgb(25, 135, 84)"}`}} 
                            disabled={isEditing} 
                            onClick={()=>{onConclude(item.id);}} 
                            className="conclude-task"
                        >
                            {item.finished ? "unfinish" : "finish"}
                        </button>

                        <button onClick={()=>setIsEditing(!isEditing)} className="edit-task">
                            edit
                        </button>

                        <button disabled={isEditing} onClick={(e)=>{onItemDelete(e)}}
                        className="delete-task">
                            delete
                        </button>
                    </div>
                </div>

             <div className={`edit-data-holder ${isEditing ? "edit-data-show" : ""}`}>

                <h1 className="edit-data-title"> Edit info of "{item.title}" </h1>

                <form onSubmit={(e) => { onSubmitData(e) }} className="edit-data">
                    <div className="input-group">
                        <label htmlFor={`new-title-${item.id}`} className="new-title-label">
                            New Title
                        </label>
                        <input 
                            id={`new-title-${item.id}`}
                            type="text"
                            className="new-title"
                            placeholder=" "
                            value={editData.title}
                            onChange={(e) => { onEditData("title", e.target.value) }}
                        />
                    </div>

                    <div className="input-group">
                        <label htmlFor={`new-desc-${item.id}`} className="new-desc-label">
                            New Description
                        </label>
                        <input 
                            id={`new-desc-${item.id}`}
                            type="text"
                            className="new-desc"
                            placeholder=" "
                            value={editData.desc}
                            onChange={(e) => { onEditData("desc", e.target.value) }}
                        />
                    </div>

                    <button className="submit">Submit Changes</button>
                </form>


                </div>
        </div>
    )
}