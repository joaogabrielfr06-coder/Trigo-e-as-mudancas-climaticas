document.addEventListener('DOMContentLoaded', () => {

    // --- QUIZ COM PONTUAÇÃO ---
    const quizData = [
        { question: "O que é estresse hídrico?", options: ["Excesso de água", "Falta de água", "Muito sol", "Fertilizante em excesso"], answer: "Falta de água" },
        { question: "Qual tecnologia ajuda no monitoramento do trigo?", options: ["Drones", "Carros elétricos", "Impressoras 3D", "Celulares"], answer: "Drones" }
    ];
    const startQuizBtn = document.getElementById('startQuiz');
    const quizContainer = document.getElementById('quizContainer');
    const quizScore = document.getElementById('quizScore');

    startQuizBtn.addEventListener('click', () => {
        quizContainer.innerHTML = '';
        let score = 0;

        quizData.forEach((q,i) => {
            const div = document.createElement('div');
            div.classList.add('question-block');
            const h3 = document.createElement('h3');
            h3.textContent = `${i+1}. ${q.question}`;
            div.appendChild(h3);

            q.options.forEach(option => {
                const btn = document.createElement('button');
                btn.textContent = option;
                btn.addEventListener('click', () => {
                    if(option === q.answer) score++;
                    btn.disabled = true;
                    checkAllAnswered();
                });
                div.appendChild(btn);
            });
            quizContainer.appendChild(div);
        });

        function checkAllAnswered(){
            const buttons = quizContainer.querySelectorAll('button');
            const allDisabled = Array.from(buttons).every(b => b.disabled);
            if(allDisabled){
                quizScore.textContent = `Você acertou ${score} de ${quizData.length} perguntas!`;
            }
        }
    });

    // --- GRÁFICO INTERATIVO AVANÇADO ---
    const canvas = document.getElementById('trigoChart');
    const ctx = canvas.getContext('2d');
    const waterSlider = document.getElementById('waterLevel');
    const waterValue = document.getElementById('waterValue');
    const waterTip = document.getElementById('waterTip');
    const impactSection = document.getElementById('impactos');

    let currentYield = parseInt(waterSlider.value);
    let displayedYield = currentYield;

    function getBarColor(percent){
        if(percent > 60) return '#4caf50';
        else if(percent > 30) return '#ffc107';
        else return '#f44336';
    }

    function getTip(percent){
        if(percent>60) return "Nível ideal de irrigação.";
        else if(percent>30) return "Atenção: irrigação moderada necessária.";
        else return "⚠ Risco de perda da colheita!";
    }

    function drawChart(yieldPercent){
        ctx.clearRect(0,0,canvas.width,canvas.height);
        const barHeight = yieldPercent*3;
        ctx.fillStyle = getBarColor(yieldPercent);
        ctx.fillRect(250,400-barHeight,100,barHeight);
        ctx.fillStyle = "#000";
        ctx.font = "20px Arial";
        ctx.fillText(`Rendimento: ${yieldPercent.toFixed(0)}%`,180,30);
        ctx.strokeStyle = "#000";
        ctx.lineWidth = 2;
        ctx.strokeRect(250,100,100,300);
    }

    function animate(){
        if(displayedYield !== currentYield){
            const diff = currentYield - displayedYield;
            displayedYield += diff*0.1;
            drawChart(displayedYield);
            requestAnimationFrame(animate);
        } else drawChart(displayedYield);
    }

    function updateUI(value){
        waterValue.textContent = value;
        waterTip.textContent = getTip(value);
        impactSection.style.backgroundColor = getBarColor(value) + '33'; // leve transparência
    }

    // Inicial
    drawChart(currentYield);
    updateUI(currentYield);

    waterSlider.addEventListener('input', ()=>{
        currentYield = parseInt(waterSlider.value);
        updateUI(currentYield);
        animate();
    });

    // --- BOTÕES DE CENÁRIOS ---
    document.querySelectorAll('.scenario-buttons button').forEach(btn=>{
        btn.addEventListener('click', ()=>{
            const level = parseInt(btn.dataset.level);
            waterSlider.value = level;
            currentYield = level;
            updateUI(currentYield);
            animate();
        });
    });
});
document.addEventListener('DOMContentLoaded', ()=>{

    // --- QUIZ COM PONTUAÇÃO ---
    const quizData = [
        { question:"O que é estresse hídrico?", options:["Excesso de água","Falta de água","Muito sol","Fertilizante em excesso"], answer:"Falta de água" },
        { question:"Qual tecnologia ajuda no monitoramento do trigo?", options:["Drones","Carros elétricos","Impressoras 3D","Celulares"], answer:"Drones" }
    ];
    const startQuizBtn = document.getElementById('startQuiz');
    const quizContainer = document.getElementById('quizContainer');
    const quizScore = document.getElementById('quizScore');

    startQuizBtn.addEventListener('click', ()=>{
        quizContainer.innerHTML = ''; quizScore.textContent = '';
        let score=0;

        quizData.forEach((q,i)=>{
            const div = document.createElement('div');
            div.classList.add('question-block');
            const h3 = document.createElement('h3');
            h3.textContent = `${i+1}. ${q.question}`;
            div.appendChild(h3);

            q.options.forEach(option=>{
                const btn = document.createElement('button');
                btn.textContent = option;
                btn.addEventListener('click', ()=>{
                    if(option===q.answer) score++;
                    btn.disabled=true; checkAllAnswered();
                });
                div.appendChild(btn);
            });
            quizContainer.appendChild(div);
        });

        function checkAllAnswered(){
            const buttons = quizContainer.querySelectorAll('button');
            if(Array.from(buttons).every(b=>b.disabled)){
                quizScore.textContent = `Você acertou ${score} de ${quizData.length} perguntas!`;
            }
        }
    });

    // --- GRÁFICO DE BARRAS INTERATIVO ---
    const canvas = document.getElementById('trigoChart');
    const ctx = canvas.getContext('2d');
    const waterSlider = document.getElementById('waterLevel');
    const waterValue = document.getElementById('waterValue');
    const waterTip = document.getElementById('waterTip');
    const impactSection = document.getElementById('impactos');

    let currentYield = parseInt(waterSlider.value);
    let displayedYield = currentYield;

    function getBarColor(percent){
        if(percent>60) return '#4caf50';
        else if(percent>30) return '#ffc107';
        else return '#f44336';
    }

    function getTip(percent){
        if(percent>60) return "Nível ideal de irrigação.";
        else if(percent>30) return "Atenção: irrigação moderada necessária.";
        else return "⚠ Risco de perda da colheita!";
    }

    function drawChart(yieldPercent){
        ctx.clearRect(0,0,canvas.width,canvas.height);
        const barHeight = yieldPercent*3;
        ctx.fillStyle = getBarColor(yieldPercent);
        ctx.fillRect(250,400-barHeight,100,barHeight);
        ctx.fillStyle = "#000";
        ctx.font = "20px Arial";
        ctx.fillText(`Rendimento: ${yieldPercent.toFixed(0)}%`,180,30);
        ctx.strokeStyle="#000"; ctx.lineWidth=2; ctx.strokeRect(250,100,100,300);
    }

    function animate(){
        if(displayedYield!==currentYield){
            displayedYield += (currentYield-displayedYield)*0.1;
            drawChart(displayedYield);
            requestAnimationFrame(animate);
        } else drawChart(displayedYield);
    }

    function updateUI(value){
        waterValue.textContent=value;
        waterTip.textContent=getTip(value);
        impactSection.style.backgroundColor=getBarColor(value)+'33';
    }

    drawChart(currentYield); updateUI(currentYield);

    waterSlider.addEventListener('input', ()=>{
        currentYield = parseInt(waterSlider.value);
        updateUI(currentYield);
        animate();
    });

    document.querySelectorAll('.scenario-buttons button').forEach(btn=>{
        btn.addEventListener('click', ()=>{
            const level = parseInt(btn.dataset.level);
            waterSlider.value=level;
            currentYield=level;
            updateUI(currentYield);
            animate();
        });
    });

    // --- SIMULADOR DE RENDIMENTO AO LONGO DOS ANOS ---
    const lineCanvas = document.getElementById('lineChart');
    const lineCtx = lineCanvas.getContext('2d');
    const years = [2025,2026,2027,2028,2029,2030];
    let yields = years.map(y=>currentYield);

    function drawLineChart(){
        lineCtx.clearRect(0,0,lineCanvas.width,lineCanvas.height);
        // Eixos
        lineCtx.strokeStyle="#000"; lineCtx.lineWidth=2;
        lineCtx.beginPath(); lineCtx.moveTo(50,10); lineCtx.lineTo(50,250); lineCtx.lineTo(580,250); lineCtx.stroke();
        // Linhas
        lineCtx.beginPath(); lineCtx.strokeStyle="#4caf50"; lineCtx.lineWidth=3;
        yields.forEach((y,i)=>{
            const x = 50 + i*100;
            const yPos = 250 - y*2;
            if(i===0) lineCtx.moveTo(x,yPos);
            else lineCtx.lineTo(x,yPos);
            lineCtx.fillStyle="#4caf50"; lineCtx.beginPath(); lineCtx.arc(x,yPos,5,0,2*Math.PI); lineCtx.fill();
        });
        lineCtx.stroke();
    }

    function updateLineChart(){
        yields = years.map(()=>currentYield);
        drawLineChart();
    }

    updateLineChart();
    waterSlider.addEventListener('input', updateLineChart);
    document.querySelectorAll('.scenario-buttons button').forEach(btn=>{
        btn.addEventListener('click', updateLineChart);
    });

});
document.addEventListener('DOMContentLoaded', () => {

    // --- QUIZ COM PONTUAÇÃO CORRIGIDO ---
    const quizData = [
        {
            question: "O que é estresse hídrico?",
            options: ["Excesso de água", "Falta de água", "Muito sol", "Fertilizante em excesso"],
            answer: "Falta de água"
        },
        {
            question: "Qual tecnologia ajuda no monitoramento do trigo?",
            options: ["Drones", "Carros elétricos", "Impressoras 3D", "Celulares"],
            answer: "Drones"
        }
    ];

    const startQuizBtn = document.getElementById('startQuiz');
    const quizContainer = document.getElementById('quizContainer');
    const quizScore = document.getElementById('quizScore');

    startQuizBtn.addEventListener('click', () => {
        quizContainer.innerHTML = ''; // limpa quiz anterior
        quizScore.textContent = '';
        let score = 0;

        quizData.forEach((q, index) => {
            const questionDiv = document.createElement('div');
            questionDiv.classList.add('question-block');

            const questionTitle = document.createElement('h3');
            questionTitle.textContent = `${index + 1}. ${q.question}`;
            questionDiv.appendChild(questionTitle);

            q.options.forEach(option => {
                const btn = document.createElement('button');
                btn.textContent = option;

                btn.addEventListener('click', function() {
                    // Evita múltiplos cliques
                    if(btn.disabled) return;

                    if(option === q.answer){
                        score++;
                        btn.style.backgroundColor = '#4caf50'; // verde para correto
                    } else {
                        btn.style.backgroundColor = '#f44336'; // vermelho para incorreto
                    }

                    // Desabilita todos os botões desta pergunta
                    const siblingButtons = questionDiv.querySelectorAll('button');
                    siblingButtons.forEach(b => b.disabled = true);

                    // Verifica se todas perguntas já foram respondidas
                    checkAllAnswered();
                });

                questionDiv.appendChild(btn);
            });

            quizContainer.appendChild(questionDiv);
        });

        function checkAllAnswered(){
            const allButtons = quizContainer.querySelectorAll('button');
            const allDisabled = Array.from(allButtons).every(b => b.disabled);
            if(allDisabled){
                quizScore.textContent = `Você acertou ${score} de ${quizData.length} perguntas!`;
            }
        }
    });

});
document.addEventListener('DOMContentLoaded', ()=>{

    // --- QUIZ COM BARRA DE PROGRESSO ---
    const quizData = [
        { question:"O que é estresse hídrico?", options:["Excesso de água","Falta de água","Muito sol","Fertilizante em excesso"], answer:"Falta de água" },
        { question:"Qual tecnologia ajuda no monitoramento do trigo?", options:["Drones","Carros elétricos","Impressoras 3D","Celulares"], answer:"Drones" }
    ];

    const startQuizBtn = document.getElementById('startQuiz');
    const quizContainer = document.getElementById('quizContainer');
    const quizScore = document.getElementById('quizScore');

    startQuizBtn.addEventListener('click', ()=>{
        quizContainer.innerHTML = '';
        quizScore.textContent = '';
        let score = 0;

        // Criar barra de progresso
        const progressBar = document.createElement('div');
        progressBar.style.width='0%';
        progressBar.style.height='20px';
        progressBar.style.background='#4caf50';
        progressBar.style.borderRadius='10px';
        progressBar.style.margin='10px 0';
        quizContainer.appendChild(progressBar);

        quizData.forEach((q,i)=>{
            const div = document.createElement('div');
            div.classList.add('question-block');

            const h3 = document.createElement('h3');
            h3.textContent = `${i+1}. ${q.question}`;
            div.appendChild(h3);

            q.options.forEach(option=>{
                const btn = document.createElement('button');
                btn.textContent = option;

                btn.addEventListener('click', function(){
                    if(btn.disabled) return;

                    if(option===q.answer){
                        score++;
                        btn.style.backgroundColor='#4caf50';
                    } else {
                        btn.style.backgroundColor='#f44336';
                    }

                    const siblingButtons = div.querySelectorAll('button');
                    siblingButtons.forEach(b=>b.disabled=true);

                    // Atualizar barra de progresso
                    const percent = ((i+1)/quizData.length)*100;
                    progressBar.style.width = percent+'%';
                    progressBar.style.transition = 'width 0.5s ease-in-out';

                    checkAllAnswered();
                });
                div.appendChild(btn);
            });

            quizContainer.appendChild(div);
        });

        function checkAllAnswered(){
            const allButtons = quizContainer.querySelectorAll('button');
            if(Array.from(allButtons).every(b=>b.disabled)){
                quizScore.textContent = `Você acertou ${score} de ${quizData.length} perguntas!`;
            }
        }
    });

    // --- GRÁFICO DE BARRA ANIMADO ---
    const canvas = document.getElementById('trigoChart');
    const ctx = canvas.getContext('2d');
    const waterSlider = document.getElementById('waterLevel');
    const waterValue = document.getElementById('waterValue');
    const waterTip = document.getElementById('waterTip');
    const impactSection = document.getElementById('impactos');

    let currentYield = parseInt(waterSlider.value);
    let displayedYield = currentYield;

    function getBarColor(percent){
        if(percent>60) return '#4caf50';
        else if(percent>30) return '#ffc107';
        else return '#f44336';
    }

    function getTip(percent){
        if(percent>60) return "Nível ideal de irrigação.";
        else if(percent>30) return "Atenção: irrigação moderada necessária.";
        else return "⚠ Risco de perda da colheita!";
    }

    function drawChart(yieldPercent){
        ctx.clearRect(0,0,canvas.width,canvas.height);
        const barHeight = yieldPercent*3;
        ctx.fillStyle = getBarColor(yieldPercent);
        ctx.fillRect(250,400-barHeight,100,barHeight);

        ctx.fillStyle="#000";
        ctx.font="20px Poppins";
        ctx.fillText(`Rendimento: ${yieldPercent.toFixed(0)}%`,180,30);

        ctx.strokeStyle="#000"; ctx.lineWidth=2;
        ctx.strokeRect(250,100,100,300);
    }

    function animate(){
        if(displayedYield!==currentYield){
            displayedYield += (currentYield-displayedYield)*0.1;
            drawChart(displayedYield);
            requestAnimationFrame(animate);
        } else drawChart(displayedYield);
    }

    function updateUI(value){
        waterValue.textContent=value;
        waterTip.textContent=getTip(value);
        impactSection.style.backgroundColor=getBarColor(value)+'33';
    }

    drawChart(currentYield); updateUI(currentYield);

    waterSlider.addEventListener('input', ()=>{
        currentYield = parseInt(waterSlider.value);
        updateUI(currentYield);
        animate();
    });

    document.querySelectorAll('.scenario-buttons button').forEach(btn=>{
        btn.addEventListener('click', ()=>{
            const level = parseInt(btn.dataset.level);
            waterSlider.value=level;
            currentYield=level;
            updateUI(currentYield);
            animate();
        });
    });

    // --- GRÁFICO DE LINHA ANIMADO ---
    const lineCanvas = document.getElementById('lineChart');
    const lineCtx = lineCanvas.getContext('2d');
    const years = [2025,2026,2027,2028,2029,2030];
    let yields = years.map(()=>currentYield);

    function drawLineChart(){
        lineCtx.clearRect(0,0,lineCanvas.width,lineCanvas.height);
        // Eixos
        lineCtx.strokeStyle="#000"; lineCtx.lineWidth=2;
        lineCtx.beginPath();
        lineCtx.moveTo(50,10);
        lineCtx.lineTo(50,250);
        lineCtx.lineTo(580,250);
        lineCtx.stroke();

        // Linha animada
        lineCtx.beginPath();
        lineCtx.strokeStyle="#4caf50";
        lineCtx.lineWidth=3;

        yields.forEach((y,i)=>{
            const x=50+i*100;
            const yPos=250 - y*2;
            if(i===0) lineCtx.moveTo(x,yPos);
            else lineCtx.lineTo(x,yPos);
        });
        lineCtx.stroke();

        // Pontos animados
        yields.forEach((y,i)=>{
            const x=50+i*100;
            const yPos=250 - y*2;
            lineCtx.fillStyle="#4caf50";
            lineCtx.beginPath();
            lineCtx.arc(x,yPos,5,0,2*Math.PI);
            lineCtx.fill();
        });
    }

    function updateLineChart(){
        yields = years.map(()=>currentYield);
        drawLineChart();
    }

    updateLineChart();
    waterSlider.addEventListener('input', updateLineChart);
    document.querySelectorAll('.scenario-buttons button').forEach(btn=>{
        btn.addEventListener('click', updateLineChart);
    });

});
// Scroll reveal
const sections = document.querySelectorAll('section');
window.addEventListener('scroll', revealSections);
function revealSections() {
    const triggerBottom = window.innerHeight * 0.85;
    sections.forEach(section => {
        const sectionTop = section.getBoundingClientRect().top;
        if(sectionTop < triggerBottom) {
            section.classList.add('show');
        }
    });
}

// Gradiente animado no gráfico de barra
function drawChart(yieldPercent){
    const gradient = ctx.createLinearGradient(0,0,0,canvas.height);
    if(yieldPercent > 60){
        gradient.addColorStop(0,'#a8e6a1');
        gradient.addColorStop(1,'#4caf50');
    } else if(yieldPercent > 30){
        gradient.addColorStop(0,'#fff3cd');
        gradient.addColorStop(1,'#ffc107');
    } else {
        gradient.addColorStop(0,'#f8d7da');
        gradient.addColorStop(1,'#f44336');
    }

    ctx.clearRect(0,0,canvas.width,canvas.height);
    const barHeight = yieldPercent*3;
    ctx.fillStyle = gradient;
    ctx.fillRect(250,400-barHeight,100,barHeight);

    ctx.fillStyle="#000";
    ctx.font="20px Poppins";
    ctx.fillText(`Rendimento: ${yieldPercent.toFixed(0)}%`,180,30);

    ctx.strokeStyle="#000"; ctx.lineWidth=2;
    ctx.strokeRect(250,100,100,300);
}
// --- GRÁFICO DE LINHA INTERATIVO E EDUCATIVO ---
const lineCanvas = document.getElementById('lineChart');
const lineCtx = lineCanvas.getContext('2d');
const years = [2025,2026,2027,2028,2029,2030];

// Cenários: valores percentuais de impacto por ano
const scenarios = {
    normal: [100, 100, 100, 100, 100, 100],
    secaModerada: [80, 75, 78, 70, 72, 68],
    secaExtrema: [50, 45, 40, 35, 30, 28]
};

let currentScenario = 'normal';

function calculateYields(sliderValue){
    // Ajusta o rendimento com base no slider de irrigação
    const base = scenarios[currentScenario];
    return base.map(v => Math.round(v * (sliderValue/100)));
}

function drawLineChart(){
    const yields = calculateYields(currentYield);
    lineCtx.clearRect(0,0,lineCanvas.width,lineCanvas.height);

    // Eixos
    lineCtx.strokeStyle="#000"; lineCtx.lineWidth=2;
    lineCtx.beginPath();
    lineCtx.moveTo(50,10);
    lineCtx.lineTo(50,250);
    lineCtx.lineTo(580,250);
    lineCtx.stroke();

    // Linha e pontos animados
    lineCtx.beginPath();
    lineCtx.strokeStyle="#4caf50";
    lineCtx.lineWidth=3;

    yields.forEach((y,i)=>{
        const x = 50+i*100;
        const yPos = 250 - y*2;
        if(i===0) lineCtx.moveTo(x,yPos);
        else lineCtx.lineTo(x,yPos);
    });
    lineCtx.stroke();

    // Pontos
    yields.forEach((y,i)=>{
        const x = 50+i*100;
        const yPos = 250 - y*2;
        lineCtx.fillStyle="#4caf50";
        lineCtx.beginPath();
        lineCtx.arc(x,yPos,6,0,2*Math.PI);
        lineCtx.fill();
        // Texto educativo
        lineCtx.font="12px Poppins";
        lineCtx.fillStyle="#333";
        lineCtx.fillText(`${y}%`, x-10, yPos-10);
    });
}

// Atualiza gráfico com slider ou cenário
function updateLineChart(){
    drawLineChart();
}

// Alterar cenário
document.querySelectorAll('.scenario-buttons button').forEach(btn=>{
    btn.addEventListener('click', ()=>{
        const level = parseInt(btn.dataset.level);
        waterSlider.value = level;
        currentYield = level;

        // Define cenário
        if(level===100) currentScenario='normal';
        else if(level===50) currentScenario='secaModerada';
        else currentScenario='secaExtrema';

        updateUI(currentYield);
        animate(); // gráfico de barra
        updateLineChart(); // gráfico de linha
    });
});

// Slider também atualiza
waterSlider.addEventListener('input', ()=>{
    currentYield = parseInt(waterSlider.value);
    updateUI(currentYield);
    animate();
    updateLineChart();
});

// Inicializa
updateLineChart();
// ==================== QUIZ TURBINADO ====================
const quizData=[
    {question:"O que é estresse hídrico?",options:["Excesso de água","Falta de água","Muito sol","Fertilizante em excesso"],answer:"Falta de água"},
    {question:"Qual tecnologia ajuda no monitoramento do trigo?",options:["Drones","Carros elétricos","Impressoras 3D","Celulares"],answer:"Drones"},
    {question:"O trigo precisa de qual clima para melhor produção?",options:["Frio intenso","Clima moderado e úmido","Deserto","Tropical extremo"],answer:"Clima moderado e úmido"},
    {question:"O que a irrigação faz no trigo?",options:["Reduz rendimento","Mantém rendimento","Aumenta doenças","Não interfere"],answer:"Mantém rendimento"},
    {question:"Qual impacto de seca extrema?",options:["Aumenta produção","Diminui produção","Não afeta","Melhora qualidade"],answer:"Diminui produção"},
    {question:"Qual a importância do trigo na alimentação mundial?",options:["Fonte de proteína","Fonte de carboidrato","Não é importante","Fonte de gordura"],answer:"Fonte de carboidrato"},
    {question:"O que sensores e drones monitoram?",options:["Solo e clima","Animais","Carros","Cidade"],answer:"Solo e clima"},
    {question:"Como o calor extremo afeta o trigo?",options:["Melhora crescimento","Reduz florescimento","Não afeta","Aumenta produção"],answer:"Reduz florescimento"},
    {question:"O que a irrigação insuficiente causa?",options:["Estresse hídrico","Mais crescimento","Sementes extras","Sem efeito"],answer:"Estresse hídrico"},
    {question:"O trigo é mais cultivado em qual continente?",options:["África","América do Sul","Europa","Ásia"],answer:"Ásia"},
    {question:"A tecnologia ajuda a:",options:["Aumentar produção","Diminuir produção","Não ajuda","Destruir planta"],answer:"Aumentar produção"},
    {question:"Qual é o principal efeito da seca prolongada?",options:["Aumento de colheita","Perda de rendimento","Não há efeito","Mais sementes"],answer:"Perda de rendimento"},
    {question:"Qual fator ambiental é mais crítico para o trigo?",options:["Chuva","Vento","Temperatura","Luminosidade"],answer:"Chuva"},
    {question:"O trigo precisa de que tipo de solo?",options:["Arenoso","Argiloso fértil","Pedregoso","Ácido extremo"],answer:"Argiloso fértil"},
    {question:"Qual é uma solução inteligente para irrigação?",options:["Sistema automatizado","Caminhões","Manual","Nada"],answer:"Sistema automatizado"}
];

const startQuizBtn=document.getElementById('startQuiz');
const quizContainer=document.getElementById('quizContainer');
const quizScore=document.getElementById('quizScore');
const quizProgress=document.getElementById('quizProgress');

startQuizBtn.addEventListener('click',()=>{
    quizContainer.innerHTML=''; quizScore.textContent=''; quizProgress.style.width='0%';
    let score=0;

    quizData.forEach((q,i)=>{
        const div=document.createElement('div'); div.classList.add('question-block');
        const h3=document.createElement('h3'); h3.textContent=`${i+1}. ${q.question}`;
        div.appendChild(h3);

        q.options.forEach(option=>{
            const btn=document.createElement('button'); btn.textContent=option;
            btn.addEventListener('click', function(){
                if(btn.disabled) return;
                if(option===q.answer){score++; btn.style.backgroundColor='#4caf50';}
                else{btn.style.backgroundColor='#f44336';}
                div.querySelectorAll('button').forEach(b=>b.disabled=true);

                quizProgress.style.width=((i+1)/quizData.length*100)+'%';
                quizProgress.style.transition='width 0.5s ease-in-out';

                if(Array.from(quizContainer.querySelectorAll('button')).every(b=>b.disabled)){
                    let medal='';
                    if(score<=4) medal='🥉 Bronze';
                    else if(score<=9) medal='🥈 Prata';
                    else medal='🥇 Ouro';
                    quizScore.innerHTML=`Você acertou ${score} de ${quizData.length} perguntas! <br>Medalha: ${medal}`;
                }
            });
            div.appendChild(btn);
        });
        quizContainer.appendChild(div);
    });
});
btn.addEventListener('click', function(){
    if(btn.disabled) return;

    if(option === q.answer){
        score++;
        btn.style.backgroundColor = '#4caf50'; // verde ao acertar
    } else {
        btn.style.backgroundColor = '#f44336'; // vermelho ao errar
    }

    div.querySelectorAll('button').forEach(b => b.disabled = true);

    quizProgress.style.width = ((i+1)/quizData.length*100)+'%';
    quizProgress.style.transition='width 0.5s ease-in-out';

    if(Array.from(quizContainer.querySelectorAll('button')).every(b => b.disabled)){
        let medal='';
        if(score <=4) medal='🥉 Bronze';
        else if(score <=9) medal='🥈 Prata';
        else medal='🥇 Ouro';
        quizScore.innerHTML = `Você acertou ${score} de ${quizData.length} perguntas! <br>Medalha: ${medal}`;
    }
});
btn.addEventListener('click', function(){
    if(btn.disabled) return;

    if(option === q.answer){
        score++;
        btn.style.backgroundColor = '#4caf50'; // verde ao acertar
    } else {
        btn.style.backgroundColor = '#f44336'; // vermelho ao errar
    }

    div.querySelectorAll('button').forEach(b => b.disabled = true);

    quizProgress.style.width = ((i+1)/quizData.length*100)+'%';
    quizProgress.style.transition='width 0.5s ease-in-out';

    if(Array.from(quizContainer.querySelectorAll('button')).every(b => b.disabled)){
        let medal='';
        if(score <=4) medal='🥉 Bronze';
        else if(score <=9) medal='🥈 Prata';
        else medal='🥇 Ouro';
        quizScore.innerHTML = `Você acertou ${score} de ${quizData.length} perguntas! <br>Medalha: ${medal}`;
    }
});
input[type=range]{height:30px;} 
