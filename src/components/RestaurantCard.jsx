import React from 'react';
import PropTypes from 'prop-types';
import './RestaurantCard.css'; // Assuming you have a CSS file for styling

const RestaurantCard = ({ name, image, rating, cuisine }) => {
    return (
        <div className="restaurant-card">
            <img src={image} alt={name} className="restaurant-image" />
            <h2 className="restaurant-name">{name}</h2>
            <p className="restaurant-cuisine">{cuisine}</p>
            <p className="restaurant-rating">Rating: {rating}</p>
        </div>
    );
};

RestaurantCard.propTypes = {
    name: PropTypes.string.isRequired,
    image: PropTypes.string.isRequired,
    rating: PropTypes.number.isRequired,
    cuisine: PropTypes.string.isRequired,
};

export default RestaurantCard;