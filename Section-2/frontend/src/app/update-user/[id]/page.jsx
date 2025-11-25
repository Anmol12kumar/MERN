'use client';                                                                  //Indicating that this is a client-side component
import axios from 'axios';
import { Formik } from 'formik';
import { useParams, useRouter } from 'next/navigation';
import React, { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import * as Yup from 'yup';

const UpdateSchema = Yup.object().shape({                                     //schema for form validation
  name: Yup.string().min(2, 'Too Short!').max(30, 'Too Long!').required('naam nahi hai kya...'),
  email: Yup.string().email('Invalid email').required('email chahiye bhai...!'),
  password: Yup.string()
    .matches(/[a-z]/, "password mein ek lowercase letter hona chahiye")
    .matches(/[A-Z]/, "password mein ek uppercase letter hona chahiye")
    .matches(/[0-9]/, "password mein ek number hona chahiye")
    .matches(/\W/, "password mein ek special character hona chahiye")         //special character
    .min(8, 'Password too short')
    .required('password chahiye bhai...!'),
  confirmPassword: Yup.string().required('confirm your password').oneOf([Yup.ref('password')], 'Passwords alag hai bhai...!')
});

const UpdateUser = () => {

  const { id } = useParams();                                                 //Getting the user ID from the URL parameters
  const router = useRouter();                                                 //Getting the router object for navigation
  const [userData, setuserData] = useState({                                  //State to hold user data
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const fetchUserData = async () => {                                         //Function to fetch user data by ID from the server
    const res = await axios.get(`http://localhost:5000/user/getbyid/${id}`);  //Making a GET request to fetch user data by ID
    console.log(res.data);                                                    //Logging the fetched data to the console
    setuserData({                                                             //Updating the userData state with the fetched data
      name: res.data.name || '',                                              //Using empty string as fallback if data is undefined
      email: res.data.email || '',                                            //Using empty string as fallback if data is undefined
      password: '',
      confirmPassword: ''
    });
  }

  useEffect(() => {
    fetchUserData();                                                          //Calling fetchUserData function when the component mounts
  }, []);

  const handleUpdate = async (values) => {                                    //Function to handle user data update
    console.log(values);

    const res = await axios.put(`http://localhost:5000/user/update/${id}`, values);//Making a PUT request to update user data by ID
    if (res.status === 200) {
      toast.success('User Updated Successfully');                                  //Logging success message
      router.push('/manage-users');                                                //Navigating back to the manage users page
    } else {
      toast.error('Error in Updating User');                                       //Logging error message
    }
  };

  return (
    <div>
      <h1 className='text-3xl py-5 text-center font-bold'>Update User</h1>

      <div className='container mx-auto bg-amber-400 rounded-lg p-10 shadow-2xl'>
        {
          userData === null ? (
            <p>Loading...Please Wait</p>
          ) : (
            <Formik
              initialValues={userData}                                                              //Setting initial form values to userData or empty strings
              onSubmit={handleUpdate}                                                               //Setting form submission handler
              enableReinitialize={true}                                                             //Enabling reinitialization of form values when userData changes
              validationSchema={UpdateSchema}                                                       //Setting form validation schema
            >
              {
                (updateForm) => {
                  return (
                    <form onSubmit={updateForm.handleSubmit}>
                      <div className="grid gap-y-4">
                        {/* Form Group */}
                        <div>
                          <label
                            htmlFor="name"
                            className="block text-sm mb-2 dark:text-white"
                          >
                            Name
                          </label>
                          <div className="relative">
                            <input
                              type="name"
                              id="name"
                              name="name"
                              onChange={updateForm.handleChange}
                              value={updateForm.values.name}
                              className="py-2.5 sm:py-3 px-4 block w-full border-gray-200 rounded-lg sm:text-sm focus:border-blue-500 focus:ring-blue-500 disabled:opacity-50 disabled:pointer-events-none dark:bg-neutral-900 dark:border-neutral-700 dark:text-neutral-400 dark:placeholder-neutral-500 dark:focus:ring-neutral-700"
                              required=""
                              aria-describedby="name-error"
                            />
                            <div className="hidden absolute inset-y-0 end-0 pointer-events-none pe-3">
                              <svg
                                className="size-5 text-red-500"
                                width={16}
                                height={16}
                                fill="currentColor"
                                viewBox="0 0 16 16"
                                aria-hidden="true"
                              >
                                <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0zM8 4a.905.905 0 0 0-.9.995l.35 3.507a.552.552 0 0 0 1.1 0l.35-3.507A.905.905 0 0 0 8 4zm.002 6a1 1 0 1 0 0 2 1 1 0 0 0 0-2z" />
                              </svg>
                            </div>
                          </div>
                          {
                            (updateForm.errors.name && updateForm.touched.name) && (      //
                              <p className='text-xs text-red-600 mt-2'>
                                {
                                  updateForm.errors.name                    //displaying error message for name field
                                }
                              </p>
                            )
                          }
                        </div>
                        {/* End Form Group */}
                        {/* Form Group */}
                        <div>
                          <label
                            htmlFor="email"
                            className="block text-sm mb-2 dark:text-white"
                          >
                            Email address
                          </label>
                          <div className="relative">
                            <input
                              type="email"
                              id="email"
                              name="email"
                              onChange={updateForm.handleChange}
                              value={updateForm.values.email}
                              className="py-2.5 sm:py-3 px-4 block w-full border-gray-200 rounded-lg sm:text-sm focus:border-blue-500 focus:ring-blue-500 disabled:opacity-50 disabled:pointer-events-none dark:bg-neutral-900 dark:border-neutral-700 dark:text-neutral-400 dark:placeholder-neutral-500 dark:focus:ring-neutral-600"
                              required=""
                              aria-describedby="email-error"
                            />
                            <div className="hidden absolute inset-y-0 end-0 pointer-events-none pe-3">
                              <svg
                                className="size-5 text-red-500"
                                width={16}
                                height={16}
                                fill="currentColor"
                                viewBox="0 0 16 16"
                                aria-hidden="true"
                              >
                                <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0zM8 4a.905.905 0 0 0-.9.995l.35 3.507a.552.552 0 0 0 1.1 0l.35-3.507A.905.905 0 0 0 8 4zm.002 6a1 1 0 1 0 0 2 1 1 0 0 0 0-2z" />
                              </svg>
                            </div>
                          </div>
                          {
                            (updateForm.errors.email && updateForm.touched.email) && (      //
                              <p className='text-xs text-red-600 mt-2'>
                                {
                                  updateForm.errors.email                    //displaying error message for name field
                                }
                              </p>
                            )
                          }
                        </div>
                        {/* End Form Group */}
                        {/* Form Group */}
                        <div>
                          <label
                            htmlFor="password"
                            className="block text-sm mb-2 dark:text-white"
                          >
                            Password
                          </label>
                          <div className="relative">
                            <input
                              type="password"
                              id="password"
                              name="password"
                              onChange={updateForm.handleChange}
                              value={updateForm.values.password}
                              className="py-2.5 sm:py-3 px-4 block w-full border-gray-200 rounded-lg sm:text-sm focus:border-blue-500 focus:ring-blue-500 disabled:opacity-50 disabled:pointer-events-none dark:bg-neutral-900 dark:border-neutral-700 dark:text-neutral-400 dark:placeholder-neutral-500 dark:focus:ring-neutral-600"
                              required=""
                              aria-describedby="password-error"
                            />
                            <div className="hidden absolute inset-y-0 end-0 pointer-events-none pe-3">
                              <svg
                                className="size-5 text-red-500"
                                width={16}
                                height={16}
                                fill="currentColor"
                                viewBox="0 0 16 16"
                                aria-hidden="true"
                              >
                                <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0zM8 4a.905.905 0 0 0-.9.995l.35 3.507a.552.552 0 0 0 1.1 0l.35-3.507A.905.905 0 0 0 8 4zm.002 6a1 1 0 1 0 0 2 1 1 0 0 0 0-2z" />
                              </svg>
                            </div>
                          </div>
                          {
                            (updateForm.errors.password && updateForm.touched.password) && (
                              <p className='text-xs text-red-600 mt-2'>
                                {
                                  updateForm.errors.password                    //displaying error message for name field
                                }
                              </p>
                            )
                          }
                        </div>
                        {/* End Form Group */}
                        {/* Form Group */}
                        <div>
                          <label
                            htmlFor="confirmPassword"
                            className="block text-sm mb-2 dark:text-white"
                          >
                            Confirm Password
                          </label>
                          <div className="relative">
                            <input
                              type="password"
                              id="confirmPassword"
                              name="confirmPassword"
                              onChange={updateForm.handleChange}
                              value={updateForm.values.confirmPassword}
                              className="py-2.5 sm:py-3 px-4 block w-full border-gray-200 rounded-lg sm:text-sm focus:border-blue-500 focus:ring-blue-500 disabled:opacity-50 disabled:pointer-events-none dark:bg-neutral-900 dark:border-neutral-700 dark:text-neutral-400 dark:placeholder-neutral-500 dark:focus:ring-neutral-600"
                              required=""
                              aria-describedby="confirmPassword-error"
                            />
                            <div className="hidden absolute inset-y-0 end-0 pointer-events-none pe-3">
                              <svg
                                className="size-5 text-red-500"
                                width={16}
                                height={16}
                                fill="currentColor"
                                viewBox="0 0 16 16"
                                aria-hidden="true"
                              >
                                <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0zM8 4a.905.905 0 0 0-.9.995l.35 3.507a.552.552 0 0 0 1.1 0l.35-3.507A.905.905 0 0 0 8 4zm.002 6a1 1 0 1 0 0 2 1 1 0 0 0 0-2z" />
                              </svg>
                            </div>
                          </div>
                          {
                            (updateForm.errors.confirmPassword && updateForm.touched.confirmPassword) && (
                              <p className='text-xs text-red-600 mt-2'>
                                {
                                  updateForm.errors.confirmPassword                    //displaying error message for name field
                                }
                              </p>
                            )
                          }
                        </div>
                        {/* End Form Group */}
                        {/* Checkbox */}
                        <div className="flex items-center">
                          <div className="flex">
                            <input
                              id="remember-me"
                              name="remember-me"
                              type="checkbox"
                              className="shrink-0 mt-0.5 border-gray-200 rounded-sm text-blue-600 focus:ring-blue-500 dark:bg-neutral-800 dark:border-neutral-700 dark:checked:bg-blue-500 dark:checked:border-blue-500 dark:focus:ring-offset-gray-800"
                            />
                          </div>
                          <div className="ms-3">
                            <label htmlFor="remember-me" className="text-sm dark:text-white">
                              I accept the{" "}
                              <a
                                className="text-blue-600 decoration-2 hover:underline focus:outline-hidden focus:underline font-medium dark:text-blue-500"
                                href="#"
                              >
                                Terms and Conditions
                              </a>
                            </label>
                          </div>
                        </div>
                        {/* End Checkbox */}
                        <button
                          type="submit"
                          className="w-full py-3 px-4 inline-flex justify-center items-center gap-x-2 text-sm font-medium rounded-lg border border-transparent bg-blue-600 text-white hover:bg-blue-700 focus:outline-hidden focus:bg-blue-700 disabled:opacity-50 disabled:pointer-events-none"
                        >
                          Update
                        </button>
                      </div>
                    </form>
                  )
                }
              }
            </Formik>                                                                               //Formik component for handling form state and submission
          )
        }
      </div>

    </div>
  )
}

export default UpdateUser;