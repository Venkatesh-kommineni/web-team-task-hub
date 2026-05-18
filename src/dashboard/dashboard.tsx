import React from 'react';
import TaskData from '../TaskData/TaskData';




function Dashboard () {

    return (
    <div>
    <header>
        <h1>Team Task Management Hub</h1>
        <p>Manage tasks, search by title, and protect delete operations with secure headers.</p>
      </header>
      <TaskData />
    </div>  
    
);
}

export  default Dashboard;