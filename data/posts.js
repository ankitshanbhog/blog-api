let posts = [
  { id: 1, title: "My First Blog", content: "Hello World", author: "name1" },
  { id: 2, title: "Second Blog", content: "Express learning", author: "name2" },
  { id: 3, title: "Learning Blog", content: "React Learning", author: "name3" }
]
let count = 3

function getNextId(){
    count++;
    return count;
}

export {posts,getNextId};