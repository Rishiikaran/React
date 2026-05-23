import React from "react";
import themeimg from './e-learning.jpg';


function App() {
  const message = "Hello, JSX works!";
  const name = "Rishiikaran";
  const paragraph = " This is a paragraph in JSX. this is random paragraph ";
  //Embedding
  const PI = 3.14159;
  const description =  `The value of PI is approximately ${PI}. `;
//using jsx to create elements
const theme = <img src = {themeimg} alt = "Theme for website"/>
const Welcome = (props)=> {
  return <div> {props.children} </div>;
}
  return (
    <Welcome>
   <div>
    <ul>
  <li><a  href="#home">Home</a></li>
 <li> <a href="#news">News</a></li>
 <li> <a href="#contact">Contact</a></li>
 <li> <a href="#about">About</a></li>
  </ul>
</div>
    </Welcome>
  );




}

export default App;
