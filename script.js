let likeEl = document.getElementById('like');
let dislikeEl = document.getElementById('dislike');
let likeCountEl = document.getElementById('s-like');
let dislikeCountEl = document.getElementById('s-dislike');
let commentForm = document.getElementById('comment-form');
let commentInput = document.getElementById('comment-input');



let cookies = document.cookie;
let savedCookies = document.cookie.split(';');
for(let c of savedCookies){
    let parts = c.trim().split('=');
    let key = parts[0];
    let value = parts[1];
    savedCookies[key] = value;
}



if (savedCookies.like) likeCountEl.innerText = savedCookies.like;
if (savedCookies.dislike) dislikeCountEl.innerText = savedCookies.dislike;
if (savedCookies.comment) commentInput.value = savedCookies.comment;


if (cookies.includes('vote=')) {
    likeEl.disabled = true;
    dislikeEl.disabled = true;
    commentInput.disabled = true;
    document.querySelector('button[type="submit"]').disabled = true;
}

let userVote = null;

likeEl.addEventListener('click', () => {
    if(userVote === 'like') return;
    if(userVote === 'dislike'){
        dislikeCountEl.innerText = parseInt(dislikeCountEl.innerText) - 1;
    }
    userVote = 'like';
    likeCountEl.innerText = parseInt(likeCountEl.innerText) + 1;
    likeEl.disabled = true;
    dislikeEl.disabled = false;
});

dislikeEl.addEventListener('click', () => {
    if(userVote === 'dislike') return;
    if(userVote === 'like'){
        likeCountEl.innerText = parseInt(likeCountEl.innerText) - 1;
    }

    userVote = 'dislike';
    dislikeCountEl.innerText = parseInt(dislikeCountEl.innerText) + 1;
    dislikeEl.disabled = true;
    likeEl.disabled = false;
});

commentForm.addEventListener('submit', (e) => {
    e.preventDefault();

    if (!userVote) {
        alert('Choose like or dislike before submitting.');
        return;
    }

    let comment = commentInput.value.trim();
    document.cookie = `vote=${userVote}; path=/`;
    document.cookie = `comment=${comment}; path=/`;
    document.cookie = `like=${likeCountEl.innerText}; path=/`;
    document.cookie = `dislike=${dislikeCountEl.innerText}; path=/`;

    likeEl.disabled = true;
    dislikeEl.disabled = true;
    commentInput.disabled = true;
    e.target.querySelector('button[type="submit"]').disabled = true;

    alert('Submission successful!');
});

commentForm.addEventListener('reset', () => {
    document.cookie = "vote=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
    document.cookie = "comment=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
    document.cookie = "like=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
    document.cookie = "dislike=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";

    likeEl.disabled = false;
    dislikeEl.disabled = false;
    commentInput.disabled = false;
    document.querySelector('button[type="submit"]').disabled = false;

    commentInput.value = '';
    likeCountEl.innerText = 0;
    dislikeCountEl.innerText = 0;
    userVote = null;

    alert('Reset successful!');
});
