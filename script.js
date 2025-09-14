let questions = ["What is the closest planet to the sun?",
                 "What is the biggeset planet?",
                 "What is the hottest planet?"]

let sugg1 = ["Mercury", "Mars", "Venus"]
let sugg2 = ["Earth", "Jupiter", "Mercury"]
let sugg3 = ["Saturn", "Uranus", "Neptune"]

let answers = ["Mercury", "Jupiter", "Venus"]

let score = 0;
let nextBtn = document.getElementById("nextBtn")
let question = document.getElementById("question")
let suggestions = document.getElementById("suggestions")
let sug1 = document.getElementById("sug1")
let sug2 = document.getElementById("sug2")
let sug3 = document.getElementById("sug3")
let answered = false
let i = 0

function showQuestion(){
    question.textContent = questions[i]
    sug1.textContent = sugg1[i]
    sug2.textContent = sugg2[i]
    sug3.textContent = sugg3[i]
    answered = false
}

showQuestion()

suggestions.addEventListener("click", (event)=>{
    if (answered){
        return
    }
    answered = true

    if(event.target.classList.contains("sug1")){
        if(sug1.textContent == answers[i]){
            sug1.classList.add("right")
            score+=1
        }
        else{
            sug1.classList.add("wrong")
        }
        sug2.classList.remove("right")
        sug2.classList.remove("wrong")
        sug3.classList.remove("wrong")
        sug3.classList.remove("right")
    }

    else if(event.target.classList.contains("sug2")){
        if(sug2.textContent == answers[i]){
            sug2.classList.add("right")
            score+=1
        }
        else{
            sug2.classList.add("wrong")
        }
        sug1.classList.remove("right")
        sug1.classList.remove("wrong")
        sug3.classList.remove("wrong")
        sug3.classList.remove("right")
    }

    else{
        if(sug3.textContent == answers[i]){
            sug3.classList.add("right")
            score+=1
        }
        else{
            sug3.classList.add("wrong")
        }
        sug2.classList.remove("right")
        sug2.classList.remove("wrong")
        sug1.classList.remove("wrong")
        sug1.classList.remove("right")
    }
    i+=1
})
nextBtn.addEventListener("click", ()=>{
    if(i < questions.length){
    sug1.classList.remove("wrong")
    sug1.classList.remove("right")
    sug2.classList.remove("right")
    sug2.classList.remove("wrong")
    sug3.classList.remove("wrong")
    sug3.classList.remove("right")
    showQuestion()
    }
    else{
        sug1.classList.remove("wrong")
        sug1.classList.remove("right")
        sug2.classList.remove("right")
        sug2.classList.remove("wrong")
        sug3.classList.remove("wrong")
        sug3.classList.remove("right")
        let showScore = document.getElementById("showScore")
        showScore.innerHTML = "Your score is: " + score + "/" + questions.length
    }
})