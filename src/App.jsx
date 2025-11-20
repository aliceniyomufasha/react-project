import React from 'react'
import Hero from './components/Hero'
import Section from './components/Section'
import State from './components/State'
import Heading from './components/Heading'
import Count from './components/count'
import Hello from './components/Hello'
import Website from './components/Website'
import { PiParagraph } from 'react-icons/pi'



const App = () => {
  return (
    <div>
    <Hero name="Erneste" faver="food" />
     <Hero name="alice" faver="freind"/>
      <Hero name="gwiza" faver="play"/>
      <Section />
      <State />
      <Heading/>
      <Count/>
      <Hello/>
      <Website/>
      <PiParagraph/>
      
    </div>
  )
}

export default App
