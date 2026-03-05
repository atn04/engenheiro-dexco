function entrarSistema(){

document.querySelector(".hero").style.display="none"

document.getElementById("sistema").classList.remove("hidden")

}

let ordens = []
let equipamentos = []
let notificacoes = []

function mostrar(secao){

document.querySelectorAll("section").forEach(s=>{
s.classList.add("hidden")
})

document.getElementById(secao).classList.remove("hidden")

}

function criarOS(){

let titulo = document.getElementById("titulo").value
let diagnostico = document.getElementById("diagnostico").value
let tempo = document.getElementById("tempo").value
let pecas = document.getElementById("pecas").value

let os = {

id: Date.now(),
titulo,
diagnostico,
tempo,
pecas,
status:"Em andamento"

}

ordens.push(os)

notificacoes.push("Nova OS criada: "+titulo)

mostrarOS()

}

function mostrarOS(){

let lista = document.getElementById("listaOS")

lista.innerHTML=""

ordens.forEach(os=>{

lista.innerHTML+=`

<div class="card">

<h3>${os.titulo}</h3>

<p><b>Diagnóstico:</b> ${os.diagnostico}</p>
<p><b>Tempo:</b> ${os.tempo}h</p>
<p><b>Peças:</b> ${os.pecas}</p>
<p><b>Status:</b> ${os.status}</p>

<select onchange="mudarStatus(${os.id}, this.value)">
<option>Em andamento</option>
<option>Aguardando peça</option>
<option>Finalizada</option>
</select>

</div>

`

})

}

function mudarStatus(id,status){

ordens.forEach(os=>{
if(os.id===id){
os.status=status
}
})

mostrarOS()

}

function addEquipamento(){

let nome = document.getElementById("equipNome").value

equipamentos.push({

id:Date.now(),
nome,
criticidade:"Média"

})

mostrarEquip()

}

function mostrarEquip(){

let lista = document.getElementById("listaEquip")

lista.innerHTML=""

equipamentos.forEach(e=>{

lista.innerHTML+=`

<div class="card">

<h3>${e.nome}</h3>
<p>Criticidade: ${e.criticidade}</p>

</div>

`

})

}

function calcularIndicadores(){

let falhas = ordens.length

let tempoTotal = 0

ordens.forEach(os=>{
tempoTotal += Number(os.tempo)
})

let mttr = tempoTotal / falhas || 0
let mtbf = 100 / falhas || 0

let disp = (mtbf/(mtbf+mttr))*100 || 0

document.getElementById("mtbf").innerText = mtbf.toFixed(2)
document.getElementById("mttr").innerText = mttr.toFixed(2)
document.getElementById("disp").innerText = disp.toFixed(2)

}

function verNotificacoes(){

alert(notificacoes.join("\n"))

}