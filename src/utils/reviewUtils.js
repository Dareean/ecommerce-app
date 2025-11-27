export const getReviews = () => {
    try {
        const review = localStorage.getItem(`reviews_${productId}`);
        return review ? JSON.parse(review) : [];
    } catch (error) {
        console.error("Error getting review:", error);
        return [];
    }
}

export const addReview = () => {
    try {
        const review = localStorage.setItem(`reviews_${productId}`, review);
    } catch (error) {
        console.error("Error menambah review: ", error);
        return [];
    }
}
