let homeScore = document.getElementById("home-score")
let guestScore = document.getElementById("guest-score")

let score = 0
let score4Guest = 0;

function plusOneHome() {
    score += 1
    homeScore.textContent = score
    highlightIfLeader()
}

function plusTwoHome() {
    score += 2
    homeScore.textContent = score
    highlightIfLeader()
}

function plusThreeHome() {
    score += 3
    homeScore.textContent = score
    highlightIfLeader()
}

function plusOneGuest() {
    score4Guest += 1
    guestScore.textContent = score4Guest
    highlightIfLeader()
}

function plusTwoGuest() {
    score4Guest += 2
    guestScore.textContent = score4Guest
    highlightIfLeader()
}

function plusThreeGuest() {
    score4Guest += 3
    guestScore.textContent = score4Guest
    highlightIfLeader()
}

let newGameBtn = document.getElementById("new-game-btn")

function startNewGame() {
    score = 0
    score4Guest = 0
    homeScore.textContent = score
    guestScore.textContent = score4Guest
    if (homeText.classList.contains("highlight"))
    {
        homeText.classList.remove("highlight")
    } else if (guestText.classList.contains("highlight"))
    {
        guestText.classList.remove("highlight")
    }
}

let homeText = document.getElementById("home-text")
let guestText = document.getElementById("guest-text")

function highlightIfLeader() {  
    if (score > score4Guest)
    {
        if (guestText.classList.contains("highlight"))
        {
            guestText.classList.remove("highlight")
        }
        homeText.classList.add("highlight")
    } else if (score < score4Guest)
    {
        if (homeText.classList.contains("highlight"))
        {
            homeText.classList.remove("highlight")
        }
        guestText.classList.add("highlight")
    } else {
        homeText.classList.remove("highlight")
        guestText.classList.remove("highlight")
    }
}