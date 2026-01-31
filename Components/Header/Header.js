import React, { useState } from 'react';
import './Header.css';

function Header() {
    const [searchTerm, setSearchTerm] = useState('');

    const handleSearch = (e) => {
        e.preventDefault();
        console.log('Searching for:', searchTerm);
        // In a real app, this would filter products
    };

    return ( <
        div className = "header" >
        <
        div className = "header__logo" >
        <
        h1 > amazon < /h1>  <
        /div>

        <
        div className = "header__search" >
        <
        form onSubmit = { handleSearch } >
        <
        input type = "text"
        className = "header__searchInput"
        placeholder = "Search products..."
        value = { searchTerm }
        onChange = {
            (e) => setSearchTerm(e.target.value)
        }
        />  <
        button type = "submit"
        className = "header__searchIcon" > 🔍
        <
        /button>  <
        /form>  <
        /div>

        <
        div className = "header__nav" >
        <
        div className = "header__option" >
        <
        span className = "header__optionLineOne" > Hello Guest < /span>  <
        span className = "header__optionLineTwo" > Sign In < /span>  <
        /div>

        <
        div className = "header__option" >
        <
        span className = "header__optionLineOne" > Returns < /span>  <
        span className = "header__optionLineTwo" > & Orders < /span>  <
        /div>

        <
        div className = "header__option" >
        <
        span className = "header__optionLineOne" > Your < /span>  <
        span className = "header__optionLineTwo" > Prime < /span>  <
        /div>

        <
        div className = "header__optionBasket" >
        <
        span className = "header__optionLineTwo header__basketCount" > 0 < /span>  <
        span className = "header__optionLineTwo" > 🛒 < /span>  <
        /div>  <
        /div>  <
        /div>
    );
}

export default Header;