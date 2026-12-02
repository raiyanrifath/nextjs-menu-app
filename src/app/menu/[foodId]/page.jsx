export const instant = false;

import React from 'react';

const FoodDetailPage = async ({params}) => {
    const {foodId}=await params;
    const res = await fetch(`https://phi-lab-server.vercel.app/api/v1/lab/foods/${foodId}`);
    const data = await res.json();
   
    const {dish_name,dish_description,origin_and_popularity}=data.data;

    return (
        <div>
            <h2>food details:{foodId}</h2>
            <div>
                <h3>{dish_name}</h3>
                <p>{dish_description}</p>
                <p>{origin_and_popularity}</p>
            </div>
        </div>
    );
};

export default FoodDetailPage;