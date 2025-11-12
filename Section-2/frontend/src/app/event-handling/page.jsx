'use client';                                                //to enable client side rendering
import React from 'react'

const EventHandling = () => {

    const PreviewImage = (e) => {
        const file = e.target.files[0];
        const reader = new FileReader();                         //inbuilt method in js to read the file

        reader.onload = (data) => {                              //it works when file is read
            const img = document.createElement('img');           //part of DOM manipulation used to create an image element
            img.src = data.target.result;                        //data.target.result contains the result of reading the file
            document.body.appendChild(img);            //appending the created image element to the end of the body of the document
        }
        reader.readAsDataURL(file);                    //it reads the content of the specified file and when reading is complete, onload event is triggered
    }

    return (
        <div className='container mx-auto py-5 cursor-none'
            onMouseMove={(e) => {
                const circle = document.getElementById('target');            //getting the circle element by id
                circle.style.left = e.clientX - 20 + 'px';                   //to center the circle on cursor
                circle.style.top = e.clientY - 20 + 'px';                    //to center the circle on cursor
                console.log(e.clientX, e.clientY);                           //to get the x and y coordinates of the mouse pointer
            }}
        >
            <h1>Event Handling Page</h1>

            {/* <div className='-z-1 size-8 bg-amber-500 rounded-full absolute' id='target'></div> */}

            <img className='-z-1 absolute h-10' src="https://th.bing.com/th/id/OIP.5OBqY-Wo-GCDLtJ5abLHVQHaHd?w=191&h=192&c=7&r=0&o=7&pid=1.7&rm=3" id='target'/>

            <button
                className='bg-blue-600 text-white p-4 text-2xl'
                onClick={() => { alert('Button was Clicked..!!') }}
                // onClick={alert('Button was Clicked..!!')}
            >
                Click Event
            </button>

            <input type="text" 
                className='border mt-5 p-3 block'
                onChange={(e) => {console.log(e.target.value);   // to see the value in console that we type in input field
                }}
            />

            <input 
            type="color"
            className='mt-5'
            onChange={(e) => {document.body.style.backgroundColor = e.target.value}}    //part of DOM manipulation
            />

            <input type="text"
            className='border p-3 block mt-5' 
            onKeyDown={(e) => {
                console.log(e.code);
            }}
            />

            <textarea className='border-2' rows={2} cols={20}></textarea>

            <input type="file" className='block mt-5'
                onChange={PreviewImage}
                accept='image/*'                            //to accept only image files
                multiple                                    //to select multiple files at once
            />

        </div>
    )
}

export default EventHandling;