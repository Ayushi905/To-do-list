import logo from './logo.svg';
import './App.css';
import Header from "./MyComponents/Header";
import ToDos from "./MyComponents/ToDos";
import Footer from "./MyComponents/Footer";
function App() {
  let todos = [
    {sno: 1,
    title: "Go to the Market",
    desc: "You need to go to the market to get this job done"
    },
    {
      sno: 2,
      title: "Solving DSA 3 problems",
      desc: "You need to solve 3 questions of DSA today"
    },
    
    {
    sno: 3,
    title: "Badminton Practice",
    desc: "You need to go for the Badminton Practice"
    }
  ]
    
  return (
    <>
      <Header/>
      <ToDos todos={todos}/> {/* this will pass todos object which 
      is created above in ToDos.js which will be accepted by props*/}
      <Footer/>
    </>
  );
}

export default App;
