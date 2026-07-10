import React from 'react'
import Contact from './Contact.jsx'

function About(props) {
  return (
    <>
    <h1>I am component 1</h1>
    <h1>My name is {props.name}</h1>
    <h1>My age is {props.age}</h1>
    <Contact name={props.name} age={props.age} email="satwik@example.com" />
    </>
  )
}

export default About