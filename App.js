// import logo from './logo.svg';
import './App.css';
import ClassComp from './component/ClassComp';
import ClickcounterComp from './component/ClickcounterComp';
import Conditionalrendering from './component/Conditionalrendering';
import Countercomps from './component/Countercomp';
import FunctionComp from './component/FunctionComp';
import HovercounterComp from './component/HovercounterComp';
import ListComp from './component/ListComp';
import MyCss from './component/MyCss';
import Myparent from './component/Myparent';
import Mypurecomp from './component/Mypurecomp';
// import MyimagesComp from './component/MyimagesComp';
import Pratik from './component/Pratik';
import  Rohit  from './component/Rohit';
import HocComp from './component/HocComp';
import UserComp from './component/UserComp';
import ErrorBound from './component/ErrorBound';

function App() {
  return (
    <div className="App">
      {/* <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Edit <code>src/App.js</code> and save to reload.
        </p>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
      </header> */}
    {/* <ClassComp  fname="Pratik" post="Developer"/>
    <FunctionComp fname="Rahul" post="Developer"/>
    <Conditionalrendering/>
    <MyCss/>
    <MyimagesComp/> */}

    <Pratik fname="Pratik" lname="Mohite" contact="9097981616" gender="Male" address="Pune" />
      <Rohit fname="Rohit Gandu" lname="sheta" contact="66666666666" gender="Trans LGBTQ+" address="Budwar Peth" />
      <Countercomps/>
      <Mypurecomp/>
      <Myparent/>
      <ListComp/>
      <ClickcounterComp/>
      {/* <HovercounterComp/>
      <HocComp/> */}
      {/* <ErrorBound>
      <UserComp user="pratik"/> </ErrorBound>
      <UserComp user="Rahul"/>
      <UserComp user="Chunmai"/>
      <UserComp user="Masala"/> */}
     
    </div>
  );
}

export default App;
