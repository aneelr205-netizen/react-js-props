import React from 'react'

export default function destructureprops({ name, city, sex, age, email, role }) {

  return (
    <div>
         <h1>{name}</h1>
         <p>City: {city}</p>
         <p>Sex: {sex}</p>
         <p>Age: {age}</p>
         <p>Email: {email}</p>
         <p>Role: {role}</p>

    </div>
  )
}
