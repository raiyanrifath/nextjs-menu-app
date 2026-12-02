"use client"
import React,{useState} from 'react';

const Counter = () => {
    const [count, setCount] = useState(0);
    console.log("Counter page rendered");

    const handleincrease = () => {
        console.log("Button clicked");
        setCount(count + 1);
    }
    return (
        <div>

         <h2 className='text-xl font-bold'>Counter: {count}</h2>

         <button  onClick={handleincrease} className='bg-blue-500 text-white px-4 py-2 rounded'>
            Click me!
         </button>
        </div>
    );
};

export default Counter;