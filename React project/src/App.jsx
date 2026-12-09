import {useState} from 'react';

export default function App(){
    const sampleUsers=[{id:1,name:"Ramesh",email:"ramesh@gmail.com"},{id:2,name:"Ram",email:"Ram@gmail.com"},{id:3,name:"Laxman",email:"Laxman@gmail.com"}];
    // const [userList,setuserList]=useState(sampleUsers);   
    return(
        <form>
            <input type="text" name="name" placeholder="enter the user"/>
            <input type="email"  name="email" placeholder="enter the email"/>
            <button type="submit">Add</button>
        
        </form>

    );

    }
