import "./App.css";

import { useState, useEffect } from "react";
import TaskManager from "./components/TaskManager";

const ProfileTemplate = ({users, userid, onLogin, onProfileDelete}) => {

  const [isDeleting, setIsDeleting] = useState(false);

  const USERCONTENT = users.find(i=>i.id===userid);

  if (!USERCONTENT) return null;

  const USERINFO = {
    userid: USERCONTENT.id,
    profile: USERCONTENT.profile,
    tasks: USERCONTENT.tasks,
  }

  const LOGIN = () => {
    if (isDeleting) return;
    return onLogin(userid)
  }

  const handleDeleteClick = () => {
    if (isDeleting) return;
    setIsDeleting(true);
  };

  const handleAnimationEnd = (e) => {
    if (isDeleting && e.target === e.currentTarget) {
      onProfileDelete(userid);
    }
  };

  return (
        <div
          className={`profile-template ${isDeleting ? "profile-deleting" : ""}`}
          onAnimationEnd={handleAnimationEnd}
        >

        <button disabled={isDeleting} onClick={handleDeleteClick} className="profile-delete">X</button>

        <img onClick={LOGIN} src={USERINFO.profile.icon} alt="user profile icon" className="profile-icon" />

        <h2 className="username">
          {USERCONTENT.profile.username}
        </h2>

        <p className="tasks-count">
          Tasks: {USERINFO.tasks.length}
        </p>

    </div>
  )

}

export default function App() {

  const STORAGE_KEY = "USERPROFILES_DATA";

  const [users, setUsers] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch (error) {
      console.error("Failed to parse saved users:", error);
      return [];
    }
  });


  const [userData, setUserDt] = useState({});

  
  const SetUserData = (userid) => {

    const __USER__ = users.find(item=>item.id===userid);

    const newData = {
      id: __USER__.id,
      profile: __USER__.profile,
      tasks: __USER__.tasks
    }

    setUserDt(newData);
  }

  // ================== TASK RELATED FUNCTIONS ================== \\
  const handle_addnewtask = (data) => {
    setUserDt((prev)=> ({
      ...prev,
      tasks: [
        ...prev.tasks,
        data
      ]
    }))
  }

  const handle_updatetasks = (tasksArray) => {
    setUserDt((prev) => ({
      ...prev,
      tasks: tasksArray
    }))
  }

  const handle_updatesingletask = (taskID, newtaskdata) => {
    setUserDt((prev) => ({
        ...prev,
        tasks: prev.tasks.map((task) => {
          if (task.id !== taskID) return task;

          return {
            ...task,
            title: newtaskdata.title !== "" ? newtaskdata.title : task.title,
            desc: newtaskdata.desc !== "" ? newtaskdata.desc : task.desc,
          };
        }),
    }));
};


  const handle_deletetask = (taskID) => {
    setUserDt((prev) => ({
      ...prev,
      tasks: prev.tasks.filter((item) => item.id !== taskID),
    }));
  };


  // ================== USER RELATED FUNCTIONS ================== \\
  const handle_signoff = () => {

    setUsers((prev)=>{
      return prev.map((profile)=>{
        return profile.id===userData.id
              ? {...profile, profile: userData.profile, tasks: userData.tasks}
              : profile
      })
    })

    console.log(users)

    setUserDt({});
  }

  // ================== USER DATA ================== \\
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
  }, [users]);
  
  // ================== PROFILES LIST ================== \\
  const PROFILES_PATH = "/assets/profiles";

  const [showProfileCreate, setShowProfileCreate] = useState(false);
  const [newProfileName, setNewProfileName] = useState("");
  const [currentSelectedProfile, setCurrentSelectedProfile] = useState(0);

  const userProfiles = [
    [`${PROFILES_PATH}/icon-cat.jpg`, "Star Cat"],
    [`${PROFILES_PATH}/icon-cat-2.jpg`, "Cat & Bones"],
    [`${PROFILES_PATH}/icon-cat-3.jpg`, "Prayeow"],
    [`${PROFILES_PATH}/icon-cat-4.jpg`, "Starry Cat"],
  ];

  const updateSelectedProfile = (X) => {
    // X = add or decrease

    const setPFP = setCurrentSelectedProfile;
    const current = currentSelectedProfile;

    if (X===true) { // ADD
      setPFP(current+1);

      if (current >= userProfiles.length-1) {
        setPFP(0);
      }

    } else { // DECREASE
      setPFP(current-1);

      if (current <= 0) {
        setPFP(userProfiles.length-1);
      }
    }
  }

  const onNewProfileCreation = () => {
    if (newProfileName === "") return;

    setShowProfileCreate(false);
    setNewProfileName("");

    const newUserData = {
      id: Date.now(),
      profile: {
        icon: userProfiles[currentSelectedProfile][0],
        username: newProfileName,
      },
      tasks: []
    }

    setUsers((prev)=>[...prev,newUserData])
  }

  const handle_deleteprofile = (profileid) => {
    setUsers((prev)=>prev.filter((user)=>user.id!==profileid));
  }

  return (
    <>
    
      <main className="main-items">

       {
        Object.keys(userData).length > 0 ? (
          <TaskManager
              data={userData}

              onTaskCreate={handle_addnewtask}
              onTaskUpdate={handle_updatetasks}      
              onTaskDelete={handle_deletetask}

              onSingleTaskUpdate={handle_updatesingletask}

              onLogout={handle_signoff}
            />
        ) :
        (
          <div className="profiles">

            <h1 className="profile-title">
              Welcome to Profisk
            </h1>

            <p className="profile-subtitle">
              Your local open-source task manager with profiles.
            </p>

            <h3 className="profiles-title">
              Select your profile
            </h3>

            <div className="task-profiles">

                {
                  users.map((user)=>(
                    <ProfileTemplate key={user.id} users={users} userid={user.id} onLogin={SetUserData} onProfileDelete={handle_deleteprofile} />
                  ))
                }

                <div className="profile-create-new">
                  <button 
                    disabled={users.length >= 5 && true} 
                    className={`${users.length >= 5 ? "add-new-disabled" : "add-new-profile"} ${showProfileCreate && "active"} `}
                    onClick={()=>{setShowProfileCreate(!showProfileCreate); setNewProfileName("");}}
                    
                  >+</button>

                  <div 
                    className={`new-profile-content ${showProfileCreate && "show"}`}

                  >
                    <h1 className="create-profile-title">Create New Profile</h1>

                    <img src={userProfiles[currentSelectedProfile][0]} className="selected-profile" />

                    <p className="selected-pfp-name">
                      PROFILE: {userProfiles[currentSelectedProfile][1]}
                    </p>

                    <button className="select-profile-left" onClick={()=>{updateSelectedProfile(false)}}>{`<`}</button>
                    <button className="select-profile-right" onClick={()=>{updateSelectedProfile(true)}}>{`>`}</button>

                    <input 
                      type="text" className="profile-name" maxLength={12}

                      value={newProfileName}
                      onChange={(e)=>{setNewProfileName(e.target.value)}}
                    />

                    <button onClick={onNewProfileCreation} className="create-profile">Create Profile</button>
                  </div>
                </div>

            </div>

          </div>

        )
       }

      </main>
    
    </>
  )
}