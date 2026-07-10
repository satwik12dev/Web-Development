import React from 'react'

function Header({logo,children}) {
  return (
    <div>
        <h1>
            I am Header Section
        </h1>
        <p>
            {logo}
        </p>
        {children}
    </div>
  )
}

export default Header