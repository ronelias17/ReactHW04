import React from 'react'
import data from './data'
import { Link } from 'react-router-dom'

export default function Characters() {
  let charStr = data.map(char => {
    return (
      <li key={char.id}> 
        <Link to={`/characters/${char.id}`}>{char.name} </Link>
      </li>
    )
  })
  return (
    <div>
      <ul>{charStr}</ul>
    </div>
  )
}
