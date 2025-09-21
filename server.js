const express = require('express');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

let contacts = [
    {id:1,
    name:'Maneesh',
    email: 'mani@gmail.com',
    phone: '9959348712'
    },
    {id:2,
    name:'Priyanka',
    email: 'priya@gmail.com',
    phone: '9959348713'
    },
    {id:3,
    name:'Chinnu',
    email: 'chinnu@gmail.com',
    phone: '9959348714'
    }
]
app.get('/contacts', (req,res)=>{
    res.json(contacts);
});

app.delete('/contacts/:id', (req,res)=>{
    const id = parseInt(req.params.id);
    const ini = contacts.length;
    contacts = contacts.filter((c)=> c.id !== id);
    if (contacts.length === ini){
        return res.status(404).json({error: "Contact Not Found"});
    }
    res.json({message : "Contact Deleted Successfully"});
})

app.post("/contacts", (req, res) => {
  const { name, email, phone } = req.body;

  if (!name || !email || !phone) {
    return res.status(400).json({ error: "All fields are required" });
  }

  const newContact = {
    id: contacts.length > 0 ? contacts[contacts.length - 1].id + 1 : 1,
    name,
    email,
    phone,
  };

  contacts.push(newContact);

  res.status(201).json(newContact);
});



const PORT = 5000;
app.listen(PORT , ()=>{
    console.log(`Server running on http://localhost:${PORT}`);
})