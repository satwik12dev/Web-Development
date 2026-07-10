import React from 'react'
import Comp3 from './Comp3'
function Contact(props) {
  console.log(props)
  return (
    <>
    <h1>I am component 2</h1>
    <h1> MY name is {props.name}</h1>
    <h1>My age is {props.age}</h1>
    <p>Email: {props.email}</p>
    <Comp3 />
    </>
  )
}

export default Contact