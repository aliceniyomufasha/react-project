

const Hero = ({name, faver}) => {
  return (
    <div>
     <h1 className='text-2xl font-bold p-4 text-gray-700'>'I'M {name}</h1>
     <p className='tex-lg text-semibold mb-4 '>my favorlty {faver}</p>
    </div>
  )
}

export default Hero
