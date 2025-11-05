import React from 'react'
import Hero from './components/Hero'
import Section from './components/Section'
import State from './components/State'

const App = () => {
  return (
    <div>
    <Hero name="Erneste" faver="food" />
     <Hero name="alice" faver="freind"/>
      <Hero name="gwiza" faver="play"/>
      <Section />
      <State />
    </div>
  )
}

export default App
