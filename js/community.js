// community.js

document.addEventListener("DOMContentLoaded", () => {
    // Sample posts
    const samplePosts = [
        { text: "My puppy seems scared of loud noises. Any tips?", date: "2026-01-10", author: "Alice" },
        { text: "How often should I trim my cat’s nails?", date: "2026-01-09", author: "Bob" },
        { text: "Looking for recommendations for a local vet in Mumbai.", date: "2026-01-08", author: "Carol" }
    ];

    // Load posts from localStorage or use sample
    let posts = JSON.parse(localStorage.getItem("communityPosts")) || samplePosts;

    updatePostList(posts);
});

// Add new post
function addPost() {
    const input = document.getElementById("postInput");
    if (!input.value.trim()) {
        alert("Please write something");
        return;
    }

    const newPost = {
        text: input.value.trim(),
        date: new Date().toISOString().split("T")[0], // YYYY-MM-DD
        author: "Pet Parent"
    };

    // Load current posts
    const posts = JSON.parse(localStorage.getItem("communityPosts")) || [];
    posts.unshift(newPost); // newest first
    localStorage.setItem("communityPosts", JSON.stringify(posts));

    // Update UI
    updatePostList(posts);

    input.value = "";
}

// Render posts in page
function updatePostList(posts) {
    const postList = document.getElementById("postList");
    postList.innerHTML = "";

    if (!posts || posts.length === 0) {
        postList.innerHTML = "<p>No posts yet. Be the first to share!</p>";
        return;
    }

    posts.forEach(post => {
        const div = document.createElement("div");
        div.className = "card";
        div.innerHTML = `
            <p>${post.text}</p>
            <small>Posted by <strong>${post.author}</strong> on ${post.date}</small>
        `;
        postList.appendChild(div);
    });
}
