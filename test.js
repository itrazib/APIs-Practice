const loadData = () => {
  fetch("https://jsonplaceholder.typicode.com/todos/1")
  //Promise to response
    .then((response) => response.json())
    //Promise to json data
    .then((data) => console.log(data));
};
const loadPost = () =>{
    const url = 'https://jsonplaceholder.typicode.com/posts'
    fetch(url)
    .then((res) => res.json())
    .then((data) => displayPost(data))
}

// const displayPost = (posts) =>{
//        const postContainer = document.getElementById('post-container');
//        postContainer.innerHTML = "";
//     //  console.log(posts)
//     posts.forEach(post => {
//         // console.log(post)
     
//         const li = document.createElement('li');
//         li.innerText = post.title;
//         // console.log(li)
//         postContainer.append(li);
//     })
// }
const displayPost = (posts) =>{
    const postContainer  = document.getElementById('post-container');
    postContainer.innerHTML = "";
    posts.forEach(post => {
        const postCard = document.createElement('div');
        postCard.innerHTML = `
        <div class="post-card">
            <h2>${post.title}</h2>
            <p>${post.body}</p>
        </div>
        `
        postContainer.appendChild(postCard)
        
    })
}
loadPost()