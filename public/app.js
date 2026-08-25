const form = document.querySelector('#form-livro');
const lista = document.querySelector('#lista-livros');

async function carregarLivros() {
  const resposta = await fetch('/livros');
  const livros = await resposta.json();

  lista.innerHTML = '';

  livros.forEach(livro => {
    const li = document.createElement('li');

    li.innerHTML = `
      <h3>${livro.titulo}</h3>
      <p>${livro.autor}</p>
      <p>${livro.ano}</p>
      <p>${livro.disponivel === 1 ? 'Disponível' : 'Emprestado'}</p>
    `;

    const status = document.createElement('button');
    status.textContent = livro.disponivel === 1 ? 'Emprestar' : 'Devolver';
    status.onclick = () => alternarStatus(livro);

    const remover = document.createElement('button');
    remover.textContent = 'Remover';
    remover.onclick = () => removerLivro(livro.id);

    li.append(status, remover);
    lista.appendChild(li);
  });
}

form.onsubmit = async (event) => {
  event.preventDefault();

  const titulo = document.querySelector('#input-titulo').value;
  const autor = document.querySelector('#input-autor').value;
  const ano = document.querySelector('#input-ano').value;

  await fetch('/livros', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ titulo, autor, ano })
  });

  form.reset();
  carregarLivros();
};

async function removerLivro(id) {
  await fetch(`/livros/${id}`, {
    method: 'DELETE'
  });

  carregarLivros();
}
carregarLivros();

// ----- TAREFA 4: emprestar / devolver um livro (PUT) -----
async function alternarStatus(livro) {
  // TAREFA: descobrir o novo valor de "disponivel" (inverter o atual: 1 vira 0, 0 vira 1)
  // TAREFA: fazer fetch PUT para a rota PUT enviando
  //       { disponivel: novoValor } no body, com headers corretos
  //       OBS: A rota PUT precisa ser criada no back-end
  // TAREFA: tratar erro com a função mostrarErro
  // TAREFA: se der certo, chamar carregarLivros() para atualizar a lista
}

carregarLivros();
