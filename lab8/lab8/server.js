const express = require("express");
const app = express();

app.use(express.json());
const posts = [];
const users = [];
app.get("/", (req, res) => {
    res.send("Hello from Express!");
});

app.post("/users", (req, res) => {
    const user = req.body;
    users.push(user);
    console.log(`User added: ${JSON.stringify(user)}`);
    res.status(201).send("User created");
});

app.get("/users/:id", (req, res) => {
    res.send(`User ID: ${req.params.id}`);
});

app.post("/posts", (req, res) => {
    // Construct the post object from the request body
    const post = {
        title: req.body.title,
        content: req.body.content
    };
    
    console.log(`Adding this new post ${JSON.stringify(post)}`);
    posts.push(post); // Add to the array
    
    console.log(`Posts: ${JSON.stringify(posts)}`);
    res.status(201).json({ message: "Post created", post: post });
});

app.get("/posts", (req, res) => {
    res.json(posts);
});


app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});
