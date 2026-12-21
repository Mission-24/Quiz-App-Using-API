async function getuser() {
    const response=await fetch("https://opentdb.com/api.php?amount=10&type=multiple&utmsource=yourname   ")
     const {results}=await response.json();
    let questions=results.map((item)=>{
        return{
        question:item.question,
        options:[item.correct_answer,...item.incorrect_answers].sort(()=>Math.random()-0.5),
        answer:item.correct_answer
        }
    });
    return questions
     }


export default getuser;
