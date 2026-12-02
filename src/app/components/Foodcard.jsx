import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

const Foodcard = ({ food }) => {
    const {id,dish_name,image_link} = food;
    return (
  <div className="card bg-base-100 w-80 shadow-sm">
  <figure>
  <Image
   width={300}
  height={300}
  src={image_link}
  alt={dish_name}>

  </Image>
  </figure>
  <div className="card-body">
    <h2 className="card-title">
      {dish_name}
      <div className="badge badge-secondary">NEW</div>
    </h2>
    {/* <p>{dish_description}</p> */}
    <div className="card-actions justify-end">
      <div className="badge badge-outline">show food</div>
      
     <Link href={`/menu/${food.id}`}>
     
      <button>
        <div className="badge bg-amber-200 badge-outline">want to buy</div>
      </button>
     
     </Link>
    </div>
  </div>
</div>
    );
};

export default Foodcard;