import React from 'react';
import Declearingprops from './declearingprops';
import Destructureprops from './destructureprops';
import './App.css';

export default function App() {

      let name = "Anil";
      let city = "kadapa";
      let sex = "Male";
      let age = 26;
      let email = "anil@example.com";
      let role = "Frontend Developer";


      let name1= "siva";
      let city1 = "chittor";
      let sex1 = "Male";
      let age1 = 24;
      let email1 = "siva@example.com";
      let role1 = "Frontend Developer";  
     

      let name2= "nikhil";
      let city2 = "tirupati";
      let sex2 = "Male";
      let age2 = 27;
      let email2 = "nikhil@example.com";
      let role2 = "Frontend Developer"; 
      
      
      let name3= "vineeth";
      let city3 = "chennai";
      let sex3 = "Male";
      let age3 = 28;
      let email3 = "vineeth@example.com";
      let role3 = "Frontend Developer";  


      let name4= "nithish";
      let city4 = "Bangalore";
      let sex4 = "Male";
      let age4 = 24;
      let email4 = "nithish@example.com";
      let role4 = "Frontend Developer";   
     

  return (
    <div class="props"> 

     <Declearingprops name={name} city={city} sex={sex} age={age} email={email} role={role}/>
     <Declearingprops name={name1} city={city1} sex={sex1} age={age1} email={email1} role={role1}/>
     <Declearingprops name={name2} city={city2} sex={sex2} age={age2} email={email2} role={role2}/>
     <Declearingprops name={name3} city={city3} sex={sex3} age={age3} email={email3} role={role3}/>
     <Declearingprops name={name4} city={city4} sex={sex4} age={age4} email={email4} role={role4}/>



      <Destructureprops name={name} city={city} sex={sex} age={age} email={email} role={role}/>
      <Destructureprops name={name1} city={city1} sex={sex1} age={age1} email={email1} role={role1}/>
      <Destructureprops name={name2} city={city2} sex={sex2} age={age2} email={email2} role={role2}/>
      <Destructureprops name={name3} city={city3} sex={sex3} age={age3} email={email3} role={role3}/>
      <Destructureprops name={name4} city={city4} sex={sex4} age={age4} email={email4} role={role4}/>

    </div>
  )
}
