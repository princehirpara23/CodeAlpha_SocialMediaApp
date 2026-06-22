let followed = false;
let followers = 0;

function toggleFollow() {

    const btn = document.getElementById("followBtn");
    const count = document.getElementById("followers");

    if (followed === false) {
        followed = true;
        followers++;

        btn.innerText = "Unfollow";
        count.innerText = followers;
    } else {
        followed = false;
        followers--;

        btn.innerText = "Follow";
        count.innerText = followers;
    }
}