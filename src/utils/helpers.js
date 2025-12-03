export const formatCurrency = (amount) => {
    return `₹${amount.toFixed(2)}`;
};

export const calculateRating = (ratings) => {
    if (ratings.length === 0) return 0;
    const total = ratings.reduce((acc, rating) => acc + rating, 0);
    return (total / ratings.length).toFixed(1);
};

export const truncateString = (str, num) => {
    if (str.length <= num) return str;
    return str.slice(0, num) + '...';
};