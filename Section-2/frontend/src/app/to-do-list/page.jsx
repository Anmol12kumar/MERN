'use client';                                                     //to enable client side rendering
import { IconTrashXFilled } from '@tabler/icons-react';
import React, { useState } from 'react'

const TodoList = () => {

    // let count = 10;
    // const [count, setCount] = useState(0);                     //for declaration of state variable
    const [taskList, setTaskList] = useState([]);                 //state variable to hold list of tasks

    const addTask = (e) => {
        if (e.key === 'Enter') {
            console.log(e.target.value);

            const newTask = {                                                             //object to hold new task details
                text: e.target.value,
                completed: false,
                date: new Date().toLocaleDateString(),                                    //date and time when task is added part of js
                time: new Date().toLocaleTimeString()                                     //time when task is added part of js
            };

            setTaskList([newTask, ...taskList]);                                          //...is spread operator       
            //updating the taskList state variable with new task added
            console.log(taskList);

            e.target.value = '';                                                          //resets the input field after pressing enter
        };
    }

    const deleteTask = (index) => {
        console.log(index);
        const temp = taskList;
        temp.splice(index, 1);
        setTaskList([...temp]);
    };

    return (
        <div className='bg-blue-400 min-h-screen'>

            <h1 className='text-center text-4xl font-bold py-10'>Todo List</h1>

            <div className='container mx-auto rounded-md shadow-lg bg-emerald-300'>
                <div className='p-5'>
                    <input
                        onKeyDown={addTask}
                        type="text"
                        placeholder='Add a new task here'
                        className='border-3 p-3 rounded w-full' />
                </div>
                <div className='p-5 border-t-2'>
                    {
                        taskList.map((task, index) => {                                      //two types of rendering:
                            return (                                                         //1. Dynamic rendering 2. Conditional rendering
                                <div
                                    key={index}                                              //key is used to uniquely identify each element in list
                                    style={{
                                        borderColor: task.completed ? 'limegreen' : 'red',
                                        backgroundColor: task.completed ? '#ddffdd' : '#ffdddd'
                                    }}
                                    className='border-4 rounded-xl p-4 mb-4 flex justify-between items-center'>
                                    <div className='flex-gap-3'>
                                        <input
                                            type="checkbox"
                                            checked={task.completed}
                                            onChange={(e) => {
                                                const temp = taskList;                       //creating a temp variable to hold current task list
                                                temp[index].completed = e.target.checked;    //updating completed status of the task at current index
                                                console.log(temp[index]);
                                                setTaskList([...temp]);                      //updating the taskList state variable with modified temp variable
                                            }} 
                                        />
                                        <p
                                            style={{ textDecoration: task.completed ? 'line-through' : 'none' }}
                                            className='text-2xl wrap-anywhere max-w-[600px]'>
                                            {task.text}</p>
                                    </div>
                                    {/* <p>{task.date + ',' + task.time}</p> */}
                                    <p>{task.date} , {task.time}</p>
                                    <button
                                        onClick={(e) => deleteTask(index)}
                                        className='bg-blue-400 text-amber-50 px-4 py-2 rounded-xl'>
                                        <IconTrashXFilled size={40} color='black'/>
                                        </button>
                                </div>
                            )
                        })
                    }
                </div>
            </div>
        </div>
    )
}

export default TodoList;