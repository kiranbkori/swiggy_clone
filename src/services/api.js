import axios from 'axios';

const API_BASE_URL = 'https://api.example.com'; // Replace with your actual API base URL

export const fetchRestaurants = async () => {
    try {
        const response = await axios.get(`${API_BASE_URL}/restaurants`);
        return response.data;
    } catch (error) {
        console.error('Error fetching restaurants:', error);
        throw error;
    }
};

export const fetchRestaurantById = async (id) => {
    try {
        const response = await axios.get(`${API_BASE_URL}/restaurants/${id}`);
        return response.data;
    } catch (error) {
        console.error(`Error fetching restaurant with id ${id}:`, error);
        throw error;
    }
};