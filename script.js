
// --- 1. FUNÇÃO DE VALIDAÇÃO ---
function posicaoSegura(tabuleiro, col) {
  const linhaAtual = tabuleiro.length;
  for (let i = 0; i < linhaAtual; i++) {
    const colOcupada = tabuleiro[i];

    if (
      colOcupada === col ||
      Math.abs(colOcupada - col) === Math.abs(i - linhaAtual)
    ) {
      return false;
    }
  }
  return true;
}

// --- 2. IMPLEMENTAÇÃO DFS (PROFUNDIDADE) ---
function resolverNRainhasDFS(N) {
  const solucoes = [];
  let nosExplorados = 0;

  function explorar(tabuleiro) {
    nosExplorados++;

    if (tabuleiro.length === N) {
      solucoes.push([...tabuleiro]);
      return;
    }

    for (let col = 0; col < N; col++) {
      if (posicaoSegura(tabuleiro, col)) {
        tabuleiro.push(col);
        explorar(tabuleiro);
        tabuleiro.pop();
      }
    }
  }

  explorar([]);
  return { solucoes, nosExplorados };
}

// --- 3. IMPLEMENTAÇÃO BFS (LARGURA) ---
function resolverNRainhasBFS(N) {
  const fila = [[]];
  const solucoes = [];
  let nosExplorados = 0;

  while (fila.length > 0) {
    const tabuleiro = fila.shift();
    nosExplorados++;

    if (tabuleiro.length === N) {
      solucoes.push(tabuleiro);
      continue;
    }

    for (let col = 0; col < N; col++) {
      if (posicaoSegura(tabuleiro, col)) {
        fila.push([...tabuleiro, col]);
      }
    }
  }

  return { solucoes, nosExplorados };
}

// --- 4. FUNÇÕES DE EXIBIÇÃO E ANÁLISE ---

function imprimirTabuleiro(tabuleiro, N) {
  console.log(`\nExemplo da primeira solução encontrada para N=${N}:`);
  for (let i = 0; i < N; i++) {
    let linhaStr = "";
    for (let j = 0; j < N; j++) {
      linhaStr += tabuleiro[i] === j ? " ♛ " : " . ";
    }
    console.log(linhaStr);
  }
}

function realizarAnaliseTotal(N) {
  console.log(`\n` + "=".repeat(50));
  console.log(` INICIANDO TESTES PARA N = ${N}`);
  console.log("=".repeat(50));

  const algoritmos = [
    { nome: "Busca em Profundidade (DFS)", fn: resolverNRainhasDFS },
    { nome: "Busca em Largura (BFS)", fn: resolverNRainhasBFS },
  ];

  algoritmos.forEach((alg) => {
    console.log(`\n> Executando ${alg.nome}...`);

    const inicioMem = process.memoryUsage().heapUsed;
    const inicioTempo = performance.now();

    const resultado = alg.fn(N);

    const fimTempo = performance.now();
    const fimMem = process.memoryUsage().heapUsed;

    const tempoTotal = (fimTempo - inicioTempo).toFixed(4);
    const memoriaGasta = Math.max(
      0,
      (fimMem - inicioMem) / 1024 / 1024,
    ).toFixed(4);

    console.log(`   a) Tempo de execução: ${tempoTotal} ms`);
    console.log(`   b) Consumo de memória aprox.: ${memoriaGasta} MB`);
    console.log(`   c) Nós explorados: ${resultado.nosExplorados}`);
    console.log(`   d) Soluções encontradas: ${resultado.solucoes.length}`);

    // Mostra o tabuleiro apenas se houver soluções
    if (resultado.solucoes.length > 0) {
      imprimirTabuleiro(resultado.solucoes[0], N);
    } else {
      console.log("   (Nenhuma solução possível para este tamanho)");
    }
    console.log("-".repeat(30));
  });

  console.log("\n--- COMPARATIVO FINAL ---");
  console.log(
    "1. Desempenho: A DFS é superior por não manter uma fila massiva de estados.",
  );
  console.log(
    "2. Aplicabilidade: A BFS é inviável para N > 9 devido ao crescimento exponencial da fila.",
  );
  console.log(
    "3. Memória: A DFS utiliza apenas a pilha de recursão O(N), enquanto a BFS armazena o nível O(N!).",
  );
}

// --- EXECUÇÃO ---

// Altere este valor para testar diferentes tamanhos (Ex: 4, 8, 10)
const N_ESCOLHIDO = 10;

realizarAnaliseTotal(N_ESCOLHIDO);
