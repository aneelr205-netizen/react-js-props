import React from 'react'

export default function declearingprops(props) {
  return (
    <div>
      <h1>{props.name}</h1>
      <p>City: {props.city}</p>
      <p>Sex: {props.sex}</p>
      <p>Age: {props.age}</p>
      <p>Email: {props.email}</p>
      <p>Role: {props.role}</p>
    </div>
  )
}
