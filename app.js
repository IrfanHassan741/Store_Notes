function dragNotes() {
    var name=document.getElementById("name")
    var email=document.getElementById("email")
    var message=document.getElementById("message")
 if(!name.value || !email.value || !message.value){
return alert("Some thing Is Missing!")
 }
 
   var obj={
    "name":name.value,
    "email":email.value,
    "message":message.value
   }
   var getitem=JSON.parse(localStorage.getItem("Notes"))
   console.log(getitem);
   if(getitem==null){
    var arr=[obj]
    localStorage.setItem("Notes",JSON.stringify(arr))
   }else{
    getitem.unshift(obj)
    localStorage.setItem("Notes",JSON.stringify(getitem))
console.log("ok");

    
   }
   name.value=""
   email.value=""
   message.value=""
renderNotesUI()
    
}

function renderNotesUI() {
    var card=document.getElementById("cards")
    var fetchNodes=JSON.parse(localStorage.getItem("Notes") )

    card.innerHTML=""


    for (let i = 0; i < fetchNodes.length; i++) {
        var obj=fetchNodes[i]
        console.log(obj);



if((obj.name).toLowerCase()!="irfan"
&&(obj.name).toLowerCase()!="rizwan"
&&(obj.name).toLowerCase()!="qamar"
&&(obj.name).toLowerCase()!="qasim"
&&(obj.name).toLowerCase()!="kamran"
&&(obj.name).toLowerCase()!="jawad"
&&(obj.name).toLowerCase()!="jaffar"
&&(obj.name).toLowerCase()!="roohullah"
){


    
    card.innerHTML += `
    <div class="card profile-card animate__animated animate__backInDown">
    
    <img src="https://picsum.photos/${i+4}00/${i+1}00" alt="Profile Image">
      

        <h2 class="profile-name">${obj.name}</h2>

        <p class="email">${obj.email}</p>

        <p class="message">
            ${obj.message}
        </p>

        <div class="btn-group">
             <button class="btn-edit"  onclick="edite(${i})">
                Edit
            </button>

               <button class="btn-delete"id="${i}" onclick="delte(this)" >
                Delete
            </button>
        </div>

    </div>
`;

}
     
       
        
   
    if((obj.name).toLowerCase()=="irfan"){

 card.innerHTML += `
    <div class="card profile-card animate__animated animate__backInDown">

        <img src="./Iran Tour.png" alt="Profile Image" title="Hello!">

        <h2 class="profile-name">${obj.name}</h2>

        <p class="email">${obj.email}</p>

        <p class="message">
            ${obj.message}
        </p>

        <div class="btn-group">
           <button class="btn-edit"  onclick="edite(${i})">
                Edit
            </button>

               <button class="btn-delete"id="${i}" onclick="delte(this)" >
                Delete
            </button>
        </div>

    </div>
`;
    }


       if((obj.name).toLowerCase()=="rizwan"){

  card.innerHTML += `
    <div class="card profile-card animate__animated animate__backInDown">

        <img src="./riz.png" alt="Profile Image" title="Hello!">

        <h2 class="profile-name">${obj.name}</h2>

        <p class="email">${obj.email}</p>

        <p class="message">
            ${obj.message}
        </p>

        <div class="btn-group">
           <button class="btn-edit"  onclick="edite(${i})">
                Edit
            </button>

               <button class="btn-delete"id="${i}" onclick="delte(this)" >
                Delete
            </button>
        </div>

    </div>
`;
    }

     if((obj.name).toLowerCase()=="qamar"||(obj.name).toLowerCase()=="qasim"){
card.innerHTML += `
    <div class="card profile-card animate__animated animate__backInDown">

        <img src="./apo.png" alt="Profile Image" title="Hello!">

        <h2 class="profile-name">${obj.name}</h2>

        <p class="email">${obj.email}</p>

        <p class="message">
            ${obj.message}
        </p>

        <div class="btn-group">
           <button class="btn-edit"  onclick="edite(${i})">
                Edit
            </button>

               <button class="btn-delete" id="${i}" onclick="delte(this)" >
                Delete
            </button>
        </div>

    </div>
`;
    }


if((obj.name).toLowerCase()=="kamran"){

  card.innerHTML += `
    <div class="card profile-card animate__animated animate__backInDown">

        <img src="./kamran.png" alt="Profile Image" title="Hello!">

        <h2 class="profile-name">${obj.name}</h2>

        <p class="email">${obj.email}</p>

        <p class="message">
            ${obj.message}
        </p>

        <div class="btn-group">
           <button class="btn-edit"  onclick="edite(${i})">
                Edit
            </button>

               <button class="btn-delete"id="${i}" onclick="delte(this)" >
                Delete
            </button>
        </div>

    </div>
`;
    }
    if((obj.name).toLowerCase()=="jawad"){

   card.innerHTML += `
    <div class="card profile-card animate__animated animate__backInDown">

        <img src="./jawad.jpg" alt="Profile Image" title="Hello!">

        <h2 class="profile-name">${obj.name}</h2>

        <p class="email">${obj.email}</p>

        <p class="message">
            ${obj.message}
        </p>

        <div class="btn-group">
           <button class="btn-edit"  onclick="edite(${i})">
                Edit
            </button>

               <button class="btn-delete"id="${i}" onclick="delte(this)" >
                Delete
            </button>
        </div>

    </div>
`;
    }

      if((obj.name).toLowerCase()=="jaffar"){

   card.innerHTML += `
    <div class="card profile-card animate__animated animate__backInDown">

        <img src="./jaffar.jpg" alt="Profile Image" title="Hello!">

        <h2 class="profile-name">${obj.name}</h2>

        <p class="email">${obj.email}</p>

        <p class="message">
            ${obj.message}
        </p>

        <div class="btn-group">
           <button class="btn-edit"  onclick="edite(${i})">
                Edit
            </button>

               <button class="btn-delete"id="${i}" onclick="delte(this)" >
                Delete
            </button>
        </div>

    </div>
`;
    } 
    if((obj.name).toLowerCase()=="roohullah"){

    card.innerHTML += `
    <div class="card profile-card animate__animated animate__backInDown">

        <img src="./Rooh.png" alt="Profile Image" title="Hello!">

        <h2 class="profile-name">${obj.name}</h2>

        <p class="email">${obj.email}</p>

        <p class="message">
            ${obj.message}
        </p>

        <div class="btn-group">
            <button class="btn-edit"  onclick="edite(${i})">
                Edit
            </button>

            <button class="btn-delete"id="${i}" onclick="delte(this)" >
                Delete
            </button>
        </div>

    </div>
`;
    }

     }

     

     

}


function edite(edite) {
  var index=JSON.parse(localStorage.getItem("Notes"))
  var name,mail,message;
  name=prompt("Enter your Updated Name",index[edite].name)
  if(name.trim()==""){
    return alert("Please write something before saving!");
  }
  mail=prompt("Enter your Updated Email",index[edite].email)
   if(mail.trim()==""){
    return alert("Please write something before saving!");
  }
  message=prompt("Enter your Updated Message",index[edite].message)
   if(message.trim()==""){
    return alert("Please write something before saving!");
  }
  index[edite].name=name
  index[edite].email=mail
  index[edite].message=message
  localStorage.setItem("Notes",JSON.stringify(index))

  renderNotesUI()
}

function delte(elemnt) {
    var get=elemnt.id;
      var data=JSON.parse(localStorage.getItem("Notes"));
data.splice(get,1)
localStorage.setItem("Notes",JSON.stringify(data))
  renderNotesUI()
}

function AllDelete() {
    var det=JSON.parse(localStorage.getItem("Notes"))
    det=[]
    localStorage.setItem("Notes",JSON.stringify(det))
  renderNotesUI()
}