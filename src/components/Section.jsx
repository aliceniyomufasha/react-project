const students = [
    {name:"alice",class:"S6MCE",address:"mugera",},
    {name:"erneste",class:"S5MCE",address:"mukaniga"},
    {name:"nshimiyumukiza",class:"S4MCE",address:"ngarama"},
    {name:"niyomufasha",class:"S2",address:"kabarore"},
]

const Section = () => {
  return (
    <div className="bg-gray-100 p-4">
    <div>
        {students.map((student,index) =>(
            <div key={index} className=" bg-blue-500 text-white">
                <div className="flex">
                       <p className="text-lg">my name is: <span className="text-green-500 px-3">{student.name}</span></p>
                <p>my class {student.class}</p>
                <p>adress {student.address}</p>
                </div>
             
            </div>
        ))}
    </div>
    </div>
  )
}

export default Section
