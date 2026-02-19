import logo from './logo.svg';
import './App.css';
import Goal_List from './Components/Goal_List';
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
  return(
    <div className='course-goals'>
      <h2>Course Goals</h2>
      <Goal_List />
    </div>
  )
}

export default App;
