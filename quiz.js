
const perguntas = Array.from({length:30}, (_,i)=>`Pergunta ${i+1}: comportamento observado no dia a dia?`);
const quiz = document.getElementById("quiz");
let total = 0;

perguntas.forEach((p,i)=>{
quiz.innerHTML += `
<div class="q">
<p>${p}</p>
<select onchange="total += parseInt(this.value)">
<option value="0">Nunca</option>
<option value="1">Raramente</option>
<option value="2">Às vezes</option>
<option value="3">Frequentemente</option>
<option value="4">Sempre</option>
</select>
</div>`;
});

function finalizarQuiz(){
localStorage.setItem("resultadoQuiz", total);
window.location.href = "pagamento.html";
}
