import React from 'react';
import { useParams } from 'react-router-dom';
import useFetch from '../hooks/useFetch';
import RestaurantCard from '../components/RestaurantCard';

const Restaurant = () => {
    const { id } = useParams();
    const { data: restaurant, loading, error } = useFetch(`/api/restaurants/${id}`);

    if (loading) return <div>Loading...</div>;
    if (error) return <div>Error fetching restaurant details.</div>;

    return (
        <div>
            <h1>{restaurant.name}</h1>
            <RestaurantCard restaurant={restaurant} />
            <p>{restaurant.description}</p>
            <h2>Menu</h2>
            <ul>
                {restaurant.menu.map(item => (
                    <li key={item.id}>{item.name} - ${item.price}</li>
                ))}
            </ul>
        </div>
    );
};

export default Restaurant;