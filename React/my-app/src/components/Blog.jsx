import React from 'react'
import Header from './Header'
function Blog({title, description, author, bgColor, children}) {
  return (<>
    <div style={{width:"600px", height:"100%", border:"2px solid red", backgroundColor:bgColor}}>
        <h1>
            Title: {title}
        </h1>
        <h1>
            Description: {description}
        </h1>
        <h1>
            Author: {author}
        </h1>
        {children}
        <Header logo="satwik sir">
            <h1>My name is satwik</h1>
        </Header>
    </div>
  </>
    
  )
}

export default Blog