import React from 'react';
import '../Footer';

function Footer() {
    return ( <
        div className = "footer" >
        <
        div className = "footer__backToTop" >
        <
        a href = "#top" > Back to top </a>  </div>

        <
        div className = "footer__content" >
        <
        div className = "footer__column" >
        <
        h3 > Get to Know Us </h3>  <ul>
        <
        li > Careers </li>  <
        li > Blog </li>  <
        li > About Amazon </li>  <
        li > Investor Relations </li>  </ul> </div>

        <
        div className = "footer__column" >
        <
        h3 > Make Money with Us </h3>  <ul>

        <
        li > Sell products on Amazon </li>  <
        li > Sell on Amazon Busines </li>  <
        li > Sell apps on Amazon </li>  <
        li > Become an Affiliate </li>  
        </ul> 
        </div>

        <
        div className = "footer__column" >
        <
        h3 > Amazon Payment Products </h3>  
        <ul>
        <
        li > Amazon Business Card </li>  <
        li > Shop with Points </li>  <
        li > Reload Your Balance </li>  <
        li > Amazon Currency Converter </li> 
        </ul> 
        </div>

        <
        div className = "footer__column" >
        <
        h3 > Need Help ? </h3>  <
        ul >
        <
        li > COVID - 19 and Amazon </li>  <
        li > Your Account </li>  <
        li > Your Orders </li>  <
        li > Shipping Rates & Policies </li>  <
        li > Returns & Replacements </li>  
        <li > Help </li>  
        </ul> 
        </div> 
         </div>

        <
        div className = "footer__bottom" >
        <
        div className = "footer__logo" >
        <h2 > amazon </h2>  
        </div> 
        <div className = "footer__copyright" >
        <p > & copy; 2024 Amazon Clone.All rights reserved. </p>  
        </div> 
        </div>  
        </div>
    );
}

export default Footer;