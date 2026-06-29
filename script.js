function calcular() {
  const nome = document.getElementById('nome').value || 'Aluno';
  const n1 = parseFloat(document.getElementById('n1').value);
  const n2 = parseFloat(document.getElementById('n2').value);
  const media = ((n1 + n2) / 2).toFixed(2);
  document.getElementById('1').textContent = `${nome} | Média: ${media}`;
}

function avaliar() {
  const nota = parseFloat(document.getElementById('nota').value);
  let msg;
  if (nota >= 6) msg = 'Aprovado';
  else if (nota >= 1) msg = 'Recuperação';
  else msg = 'Reprovado';
  document.getElementById('2').textContent = msg;
}