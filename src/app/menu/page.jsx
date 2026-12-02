import React from 'react';
import Foodcard from '../components/Foodcard';

export const instant = false;

const MenuPage = async () => {
    const res= await fetch('https://phi-lab-server.vercel.app/api/v1/lab/foods/top-foods');
    const data= await res.json();
    const foods= data.data;
    console.log('food data',foods);

    return (
        <div >
            
            <div className='grid grid-cols-3 gap-4'>
                {foods.map(food => <Foodcard key={food.id} food={food} />)}
            </div>
        </div>
    );
};

export default MenuPage;