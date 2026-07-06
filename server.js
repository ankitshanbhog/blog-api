import express from 'express'
const app = express()
app.use(express.json())

let posts = [
  { id: 1, title: "My First Blog", content: "Hello World", author: "name1" },
  { id: 2, title: "Second Blog", content: "Express learning", author: "name2" },
  { id: 3, title: "Learning Blog", content: "React Learning", author: "name3" }
]
let count = 3

app.get("/posts", (req, res) => {
    res.json(posts)
})

app.get("/posts/:id", (req, res) => {
    const pid = Number(req.params.id)
    const post = posts.find((post) => post.id === pid)
    if (post) {
        res.json(post)
    } else {
        res.status(404).json({ message: "Post not Found" })
    }
})

app.post("/posts", (req, res) => {
    if (!req.body.title || !req.body.content) {
        return res.status(400).json({ message: "Bad Request" })
    }
    count++
    const new_post = req.body
    new_post.id = count
    posts.push(new_post)
    res.status(201).json(new_post)
})

app.put("/posts/:id", (req, res) => {
    const ppid = Number(req.params.id)
    const put_post = posts.find((post) => post.id === ppid)
    if (put_post) {
        const updated_post = { ...put_post, ...req.body }
        const index = posts.findIndex((post) => post.id === ppid)
        posts[index] = updated_post
        res.json(updated_post)
    } else {
        res.status(404).json({ message: "Page not Found" })
    }
})

app.delete("/posts/:id", (req, res) => {
    const pid = Number(req.params.id)
    const post = posts.find((post) => post.id === pid)
    if (post) {
        posts = posts.filter((post) => post.id !== pid)
        res.status(204).send()
    } else {
        res.status(404).json({ message: "Post not found" })
    }
})

app.listen(3000, () => {
  console.log("Server running on port 3000")
})