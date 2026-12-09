import { createRoot } from 'react-dom/client'

const users= [{id: 1,
    name: "Leanne Graham",
    username: "Bret",
    email: "Sincere@april.biz"
},{id: 2,
    name: "Ervin Howell",
    username: "Antonette",
    email: "Shanna@melissa.tv",}];


function ProfileCard(obj1){
  return(
    <div>
      <h1>{obj1.name}</h1>
      <h1>{obj1.id}</h1>
    </div>
  );
}

function UserCard(obj2){
  return(
    <div>
      <ProfileCard name={obj2.user.name} id={obj2.user.id}/>
      <p>username:{obj2.user.username}</p>
      <p>Email:{obj2.user.email}</p>
    </div>
  );
}

createRoot(document.getElementById('root')).render(<main><UserCard user={users[0]}/><br/><br/><UserCard user={users[1]}/></main>);

