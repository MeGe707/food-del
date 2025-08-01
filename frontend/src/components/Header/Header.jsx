import React from 'react'
import './Header.css';


const Header = () => {
  return (
    <div className='header'>
        <div className="header-contents">
            <h2>
                Order your favourite food here
            </h2>
            <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Vitae deserunt suscipit omnis accusamus iusto molestias? Hic accusantium aspernatur amet, provident mollitia alias voluptate iusto similique asperiores repudiandae sequi illum aperiam adipisci facilis eos minus eligendi!</p>
            <button className='h-button'>View Menu</button>
        </div>
    </div>
  )
}

export default Header