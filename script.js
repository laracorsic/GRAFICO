var dadosGrafico = [];
var chart = new CanvasJS.Chart("chartContainer", {
    title: { text: "Médias dos Alunos" },
    axisY: { minimum: 0, maximum: 10 },
    data: [{ type: "column", dataPoints: dadosGrafico }]
});
chart.render();

function cadastrar() {
    var nome = document.getElementById("nome").value;
    var n1 = parseFloat(document.getElementById("n1").value);
    var n2 = parseFloat(document.getElementById("n2").value);
    var n3 = parseFloat(document.getElementById("n3").value);

    var media = (n1 + n2 + n3) / 3;
    var cor = media >= 7 ? "green" : "red";
    var situacao = media >= 7 ? "Aprovado" : (media >= 5 ? "Recuperação" : "Reprovado");

    document.getElementById("res").innerHTML = `Aluno: ${nome} | Média: ${media.toFixed(1)} | ${situacao}`;

    dadosGrafico.push({ 
        label: nome, 
        y: parseFloat(media.toFixed(1)), 
        color: cor 
    });

    chart.render();

    document.getElementById("nome").value = "";
    document.getElementById("n1").value = "";
    document.getElementById("n2").value = "";
    document.getElementById("n3").value = "";
}
