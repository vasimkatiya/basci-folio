import React from 'react'

const EduCard = ({qualifiaction,percentages}) => {
  return (
    <div className="edu-card">
        <h1>{qualifiaction}</h1>
        <h3>{percentages}</h3>
    </div>
  )
}

export default EduCard