const express = require('express');
const bcrypt = require('bcrypt');

const app = express();
app.use(express.json());

const users = [];

app.get('/users', (req, res) => {
  res.json(users.map(u => ({ name: u.name })));
});

app.post('/users', async (req, res) => {
  try {
    const { name, password } = req.body;

    if (!name || !password) {
      return res.status(400).send('Name and password required');
    }

    if (users.find(u => u.name === name)) {
      return res.status(409).send('User already exists');
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    users.push({ name, password: hashedPassword });
    res.status(201).send('User created');
    
  } catch (err) {
    res.status(500).send();
  }
});

app.post('/users/login', async (req, res) => {
  const user = users.find(u => u.name === req.body.name);
  m
  if (!user) 
        return res.status(400).send('Cannot find user');

  try {
    if (await bcrypt.compare(req.body.password, user.password)) {
      res.send('Success');
    } else {
      res.status(401).send('Invalid credentials');
    }
  } catch {
    res.status(500).send();
  }
});

app.listen(3000, () => {
  console.log('Server running on port 3000');
});
