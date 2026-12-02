import React from 'react';
import Counter from '../components/Counter';

const DashboardPage = () => {
    console.log("Dashboard page rendered");
    return (
        <div>
            <h2>Dashboard</h2>
            <Counter />
            <ul>
                <li> item1 </li>
                    
                   
                <li>item2</li>
                <li>item3</li>
            </ul>
        </div>
    );
};

export default DashboardPage;