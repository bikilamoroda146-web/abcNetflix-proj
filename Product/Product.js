import React from 'react';
import './Product.css';

function Product({ id, title, price, rating, image, description }) {
    const handleAddToBasket = () => {
        console.log('Added to basket:', title);
        // In a real app, this would add to cart state
        alert(`Added ${title} to basket!`);
    };

    return ( <
        div className = "product" >
        <
        div className = "product__info" >
        <
        p className = "product__title" > { title } <
        /p>  <
        p className = "product__price" >
        <
        small > $ < /small> <
        strong > { price } < /strong> <
        /p>  <
        div className = "product__rating" > {
            Array(Math.floor(rating))
            .fill()
            .map((_, i) => ( <
                span key = { i } > ⭐ < /span>
            ))
        } {
            rating % 1 !== 0 && < span > ✨ < /span>}  <
                span className = "product__ratingNumber" > ({ rating }) < /span> <
                /div> <
                p className = "product__description" > { description } < /p>  <
                /div>

            <
            img src = { image }
            alt = { title }
            className = "product__image" / >

                <
                button onClick = { handleAddToBasket }
            className = "product__button" >
                Add to Basket <
                /button> <
                /div>
        );
    }

    export default Product;