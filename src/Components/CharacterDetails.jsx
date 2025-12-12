import React from 'react'
import data from './data'
import { useParams } from 'react-router'

export default function CharacterDetails() {
  const {id} = useParams();
  let char = data.find(char => char.id === Number(id))
  if(char === undefined)
    return(<h2>Character Was Not Found</h2>)
  return (
    <div style={char.side === "Light"?{color:"Blue"}:{color:"Red"}}>
      <h2>Name: {char.name}</h2>
      <h2>Role: {char.role}</h2>
      <h2>Side: {char.side}</h2>
    </div>
  )
}
