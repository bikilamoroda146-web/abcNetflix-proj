import React from 'react';
import Product from '../../Product/Product';
import { products } from '../../Data/Products';
import './Home.css';

function Home() {
    return (
    <div className = "home" >
        <div className = "home__container" >
        <img className = "home__image"
        src = "https://via.placeholder.com/1500x300?text=Amazon+Banner"
        alt = "Banner"/>

        <div className = "home__row" > {
            products.slice(0, 2).map((product) => ( <
                Product key = { product.id }
                id = { product.id }
                title = { product.title }
                price = { product.price }
                rating = { product.rating }
                image = { product.image }
                description = { product.description }
                />
            ))
        }
        </div>

        <div className = "home__row" > {
            products.slice(2, 5).map((product) => ( <
                Product key = { product.id }
                id = { product.id }
                title = { product.title }
                price = { product.price }
                rating = { product.rating }
                image = { product.image }
                description = { product.description }
                />
            ))
        }
        </div>

        <div className = "home__row" > {
            products.slice(5).map((product) => ( <
                Product key = { product.id }
                id = { product.id }
                title = { product.title }
                price = { product.price }
                rating = { product.rating }
                image = { product.image }
                description = { product.description }
                />
            ))
        }
        </div>
        </div>
        </div>
    );
}

export default Home;