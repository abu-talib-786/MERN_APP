// import logo from './logo.svg';
import { useState } from 'react';
import './App.css';
import Goal_List from './Components/Goal_List/Goal_List';
import New_Goal from './Components/NewGoal/New_Goal';

// 
// function App() {
  // return (
    // <div className="App">
      {/* <header className="App-header"> */}
        {/* {/* <img src={logo} className="App-logo" alt="logo" /> */}
        // <p>
          // Edit <code>src/App.js</code> and save to reload.
        // </p>
        // <a
          // className="App-link"
          // href="https://reactjs.org"
          // target="_blank"
          // rel="noopener noreferrer"
        // >
          // Learn React
        // </a> */}
      {/* </header> */}
    {/* </div> */}
  // );
// }

const App = () => {

  const [courseGoals, setCourseGoals] = useState([
    { id: "1", text: "Finish the course" },
    { id: "2", text: "Learn all about the course main topic" },
    { id: "3", text: "Help other students in the course Q&A" },
  ]); 

  const addNewGoalHandler = (NewGoal) => {
    setCourseGoals((prevGoals) => {
      return [...prevGoals, NewGoal]
    })
    //setCourseGoals(courseGoals.concat(NewGoal));
    console.log(courseGoals, "courseGoals array inside addNewGoalHandler");
  };

  return(
    <div className='course-goals'>
      <h2>Course Goals</h2>
      <New_Goal onAddGoal={addNewGoalHandler}/>
      <Goal_List goals={courseGoals}/>
    </div>
  )
}

export default App;
