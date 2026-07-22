document.addEventListener('DOMContentLoaded',()=>{
   
const input = document.getElementById('input-field');
const submit = document.getElementById('search');
let easy = document.querySelector('.easy');
let medium = document.querySelector('.mid');
let hard = document.querySelector('.hard');
let easySolved = document.getElementById('solvedNum1');
let midSolved = document.getElementById('solvedNum2');
let hardSolved = document.getElementById('solvedNum3');
let totalCount = document.getElementById('totalAttempts')

function handleInput(username){
     if(username.trim() === ''){
        alert("username should not be empty");
        return;
     }
     const usernameRegex = /^[a-zA-Z0-9_.-]{3,20}$/;
     const isMatching = usernameRegex.test(username);
     if(!isMatching){
        alert("Invalid Username");  
     }
     return isMatching;
}

async function handleData(username){
    submit.innerText = "Searching";
    submit.disabled = true;
     const proxyUrl = 'https://cors-anywhere.herokuapp.com/';
     const url = 'https://leetcode.com/graphql';
     try{
     const graphql = JSON.stringify({
     query: `  
     query userSessionProgress($username: String!) {
      allQuestionsCount {
        difficulty
        count
      }
      matchedUser(username: $username) {
        submitStats {
          acSubmissionNum {
            difficulty
            count
            submissions
          }
          totalSubmissionNum {
            difficulty
            count
            submissions
          }
        }
      }
    }
  `,
  variables: { "username": `${username}` }
})
       let res = await fetch(proxyUrl+ url,{
        method:"POST",
        headers:{
            'Content-Type' : 'application/json'
        },
        body:graphql,
     })   
       if(!res.ok){
         throw new Error(`Error: ${res.status}`);
       }
       const newdata = await res.json();
       console.log(newdata);
       displayData(newdata);
        }
     catch(err){
        console.log("Error",err);
     }
     finally{
        submit.innerText = "Search";
        submit.disabled = false;
     }
      
    } 

function updateUi(solved,total,label,circle){
     const progress = (solved/total)*100;
     circle.style.setProperty("--progress-degree", `${progress}%`);
     label.textContent = `${solved}/${total}`;
   
}

function displayData(newdata){
     const totalques = newdata.data.allQuestionsCount[0].count;
     const totalEasyQues = newdata.data.allQuestionsCount[1].count;
     const totalMidQues = newdata.data.allQuestionsCount[2].count;
     const totalHardQues = newdata.data.allQuestionsCount[3].count;

     const solvedTotalQues = newdata.data.matchedUser.submitStats.acSubmissionNum[0].count;
     const solvedTotalEasy = newdata.data.matchedUser.submitStats.acSubmissionNum[1].count;
     const solvedTotalMid = newdata.data.matchedUser.submitStats.acSubmissionNum[2].count;
     const solvedTotalHard = newdata.data.matchedUser.submitStats.acSubmissionNum[3].count;
     updateUi(solvedTotalEasy,totalEasyQues,easySolved,easy);
     updateUi(solvedTotalMid,totalMidQues,midSolved,medium);
     updateUi(solvedTotalHard,totalHardQues,hardSolved,hard);

}

submit.addEventListener('click',()=>{
     const username = input.value;
     console.log("printing username: "+ username);
     if(handleInput(username)){
           handleData(username);
     }
  })
})