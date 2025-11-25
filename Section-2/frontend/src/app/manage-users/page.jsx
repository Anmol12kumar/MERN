'use client';                                                               //Indicating that this is a client-side component
import { IconPencilCheck, IconTrash } from '@tabler/icons-react';                            //importing trash icon from tabler icons
import axios from 'axios'                                                   //importing axios for making HTTP requests
import Link from 'next/link';                                               //importing Link component for client-side navigation
import React, { useEffect, useState } from 'react'                          //importing React and necessary hooks
import toast from 'react-hot-toast';

const manageUsers = () => {

    const [loading, setloading] = useState(false)
    const [userList, setuserList] = useState([])

    const fetchUsers = async () => {                                        //Function to fetch all users from the server
        setloading(true);                                                   //Setting loading to true before fetching data
        const res = await axios.get("http://localhost:5000/user/getall");   //Making a GET request to fetch all users
        console.log(res.data);                                              //Logging the fetched data to the console
        setuserList(res.data);                                              //Updating the userList state with the fetched data
        setloading(false);                                                  //Setting loading to false after data is fetched
    }

    console.log(userList);                                                  //Logging the userList state to the console

    const deleteUser = async (userId) => {
        const res = await axios.delete(`http://localhost:5000/user/delete/${userId}`) //Making a DELETE request to delete a user by ID
        if (res.status === 200) {
            fetchUsers();                                           //Refetching the user list after successful deletion
            toast.success("User Deleted Successfully");             //Showing success message
        }                                                           //Checking if the response status is 200 (OK)
        else {
            toast.error("Error in Deleting User");                  //Showing error message if deletion fails
        }
    }

    useEffect(() => {
        fetchUsers();                                                       //Calling fetchUsers function when the component mounts
    }, []);

    return (
        <div className='bg-gradient-to-r from-emerald-400 via-teal-500 to-blue-600 min-h-screen py-20'>
            <h1 className='text-center font-extrabold text-4xl text-white mb-10 drop-shadow-lg'>
                Manage Users
            </h1>

            <div className='container mx-auto bg-white p-6 rounded-xl shadow-2xl'>
                {
                    loading ? (                                                    //Conditional rendering based on loading state
                        <p>Loading...Please Wait...!!</p>
                    ) : (
                        <table className='w-full border-2 shadow-2xl'>
                            <thead className='bg-gray-800 text-white text-xl'>
                                <tr className='text-left border-b-2 border-white'>
                                    <th className='p-4 '>Email</th>
                                    <th className='p-4 '>Registered At</th>
                                    <th className='p-4 '>Actions</th>
                                    <th className='p-4 '>Name</th>
                                </tr>
                            </thead>
                            <tbody className=''>
                                {
                                    userList.map((user) => {                       //Iterating over userList to display each user's details
                                        return (
                                            <tr key={user._id} className='border-b-2 hover:bg-blue-300 transition duration-200 ease-in-out odd:bg-gray-300 even:bg-gray-100'>
                                                {/* Using user ID as key for each row */}
                                                <td className='p-2'>{user.name}</td>
                                                <td className='p-2'>{user.email}</td>
                                                <td className='p-2'>{user.createdAt}</td>
                                                <td className='p-2'>
                                                    <button className='group relative bg-green-600 text-white px-4 py-2 rounded-lg shadow-md transition hover:bg-green-700'>
                                                        <span className="block group-hover:hidden">Update</span>
                                                        <Link href={`/update-user/${user._id}`}>  {/*${user._id} => This is called interpolation*/} {/* Link to update user page with user ID */}
                                                            <IconPencilCheck size={20} className="hidden group-hover:block" />
                                                        </Link>
                                                    </button>
                                                    <button onClick={() => { deleteUser(user._id) }}    // Delete user button with onClick handler
                                                        className='group relative bg-red-600 text-white px-4 py-2 rounded-lg shadow-md transition hover:bg-red-700 ml-4'>
                                                        <span className="block group-hover:hidden">Delete</span>
                                                        <IconTrash size={20} className="hidden group-hover:block" />
                                                    </button>
                                                </td>
                                            </tr>
                                        )
                                    })                                             //Mapping through userList to display each user's details
                                }
                            </tbody>
                        </table>
                    )
                }
            </div>
        </div>
    )
}

export default manageUsers;