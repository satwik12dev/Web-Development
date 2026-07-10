import React from 'react'
import About from './components/About.jsx'
import Blog from './components/Blog.jsx'
function App(){
  const title = "React JS intro"
  const description = "React is a SPA UI lib"
  const author = "njdgnkjgnb"
  return (
  <>
    <Blog title= {title} description={description} author = {author} bgColor="Pink">
      <h1>This is blog dashboard</h1>
    </Blog>
    <Blog title= "Node js" description= "Node js env" author = "fvdvbhb" bgColor="Orange">
      <h1>This is blog dashboard 2 </h1>
    </Blog>
    <Blog title="njfn" description="dnjfnvvjnvbjvkjvvnvkjfvkjvf" author = "dcbcbc" bgColor="Green">
      <h1>This is blog dashboard 3 </h1>
    </Blog>
    
  </>
  )
}
 
export default App;