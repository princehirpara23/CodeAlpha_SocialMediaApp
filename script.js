function createPost() {

    let postText = document.getElementById("postInput").value;

    if (postText.trim() === "") {
        alert("Please write something!");
        return;
    }

    let post = document.createElement("div");
    post.className = "post";

    post.innerHTML = `
        <h4>Prince Hirpara</h4>
        <p>${postText}</p>

        <button onclick="likePost(this)">
            👍 Like (<span>0</span>)
        </button>

        <button onclick="commentPost()">
            💬 Comment
        </button>
    `;

    document.getElementById("postsContainer").prepend(post);

    document.getElementById("postInput").value = "";
}

function likePost(button) {

    let countSpan = button.querySelector("span");

    let count = parseInt(countSpan.innerText);

    count++;

    countSpan.innerText = count;
}

function commentPost() {

    let comment = prompt("Enter your comment:");

    if (comment && comment.trim() !== "") {
        alert("Comment Added: " + comment);
    }
}