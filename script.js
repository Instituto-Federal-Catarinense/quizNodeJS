const myQuestions = [
    {
        question: "1. Qual é a principal responsabilidade do Node.js em uma aplicação web do lado do servidor?",
        answers: { a: "Gerenciar a interface do usuário (UI)", b: "Manipular eventos e requisições assíncronas", c: "Criar animações e efeitos visuais", d: "Controlar o layout das páginas HTML" },
        correctAnswer: "b",
        rationale: "Node.js é uma plataforma de tempo de execução JavaScript que se destaca na manipulação de eventos e requisições assíncronas de forma não-bloqueante, ideal para back-end."
    },
    {
        question: "2. O que é o Express.js?",
        answers: { a: "Um framework de front-end para construir interfaces de usuário", b: "Um framework de back-end minimalista para Node.js", c: "Um ORM para interagir com bancos de dados", d: "Um compilador de código JavaScript" },
        correctAnswer: "b",
        rationale: "Express.js é um framework web minimalista e flexível para Node.js que fornece um conjunto robusto de recursos para o desenvolvimento de aplicações web e APIs."
    },
    {
        question: "3. Qual é a função de um middleware no Express.js?",
        answers: { a: "Controlar a aparência visual da página", b: "Interceptar e processar requisições HTTP", c: "Traduzir o código JavaScript para outra linguagem", d: "Armazenar dados permanentemente no servidor" },
        correctAnswer: "b",
        rationale: "Middlewares são funções que têm acesso aos objetos de requisição (req), resposta (res) e à próxima função de middleware, executando tarefas como autenticação, log e processamento de dados."
    },
    {
        question: "4. Qual dos seguintes métodos HTTP é usado para criar um novo recurso no servidor?",
        answers: { a: "GET", b: "PUT", c: "DELETE", d: "POST" },
        correctAnswer: "d",
        rationale: "O método POST é usado para enviar dados ao servidor para criar um novo recurso. Por exemplo, enviar um formulário de cadastro de usuário."
    },
    {
        question: "5. O que significa 'ORM' no contexto de banco de dados?",
        answers: { a: "Object Relationship Manager", b: "Operational Resource Model", c: "Object-Relational Mapping", d: "Online Request Middleware" },
        correctAnswer: "c",
        rationale: "ORM significa Object-Relational Mapping (Mapeamento Objeto-Relacional). Ele permite interagir com um banco de dados usando objetos em sua linguagem de programação, em vez de SQL puro."
    },
    {
        question: "6. Qual é o papel do Sequelize?",
        answers: { a: "É um banco de dados NoSQL", b: "É um ORM para Node.js", c: "É um template engine para views", d: "É um pacote para gerenciar senhas" },
        correctAnswer: "b",
        rationale: "Sequelize é um ORM (Object-Relational Mapping) baseado em Promises para Node.js, que facilita a interação com bancos de dados relacionais como MySQL, PostgreSQL, SQLite e SQL Server."
    },
    {
        question: "7. No padrão MVC, qual componente é responsável por interagir com o banco de dados e manipular os dados?",
        answers: { a: "View (Visão)", b: "Controller (Controlador)", c: "Model (Modelo)", d: "Service (Serviço)" },
        correctAnswer: "c",
        rationale: "O Model representa a camada de dados e lógica de negócio. Ele interage diretamente com o banco de dados, recuperando, salvando e manipulando informações."
    },
    {
        question: "8. O que a camada 'View' (Visão) representa no padrão MVC?",
        answers: { a: "Onde a lógica de negócio é implementada", b: "A interface do usuário que exibe os dados", c: "Onde as rotas HTTP são definidas", d: "Onde o banco de dados é configurado" },
        correctAnswer: "b",
        rationale: "A View é a camada de apresentação. Ela é responsável por exibir os dados ao usuário, geralmente na forma de HTML, CSS e JavaScript."
    },
    {
        question: "9. Qual é o papel de um 'Controller' (Controlador) no padrão MVC?",
        answers: { a: "Criar o layout da página web", b: "Definir a estrutura do banco de dados", c: "Gerenciar a interação entre o Model e a View", d: "Manipular o ciclo de vida do servidor" },
        correctAnswer: "c",
        rationale: "O Controller atua como um intermediário. Ele recebe a requisição do usuário, usa o Model para manipular os dados necessários e passa esses dados para a View, que irá renderizar a resposta."
    },
    {
        question: "10. Qual é a sintaxe correta para instalar o Express.js usando npm?",
        answers: { a: "npm start express", b: "npm install express", c: "npm get express", d: "npm run express" },
        correctAnswer: "b",
        rationale: "O comando npm install express é o comando padrão para instalar o pacote Express.js em um projeto Node.js."
    },
    {
        question: "11. Em Node.js, como você importa um módulo externo?",
        answers: { a: "using 'nome-do-modulo'", b: "require('nome-do-modulo')", c: "import 'nome-do-modulo' from 'module'", d: "getModule('nome-do-modulo')" },
        correctAnswer: "b",
        rationale: "O comando `require()` é a forma padrão de importar módulos no CommonJS, o sistema de módulos nativo do Node.js."
    },
    {
        question: "12. Qual é a porta padrão para um servidor web em Node.js e Express?",
        answers: { a: "8080", b: "3000", c: "27017", d: "5432" },
        correctAnswer: "b",
        rationale: "A porta 3000 é uma convenção comum e largamente utilizada para servidores de desenvolvimento com Node.js e Express."
    },
    {
        question: "13. O que é um 'router' no Express.js?",
        answers: { a: "Um pacote para estilizar a interface", b: "Uma classe para gerenciar o estado da aplicação", c: "Uma forma de agrupar rotas relacionadas", d: "Uma ferramenta para migração de banco de dados" },
        correctAnswer: "c",
        rationale: "Express Routers são mini-aplicações do Express, que podem ter seus próprios middlewares e rotas. Eles são usados para organizar o código em partes lógicas."
    },
    {
        question: "14. Como você define uma rota GET para o caminho '/users' no Express.js?",
        answers: { a: "app.get('/users', function() {})", b: "app.post('/users', function() {})", c: "app.route('/users').get(function() {})", d: "app.defineRoute('/users', 'GET', function() {})" },
        correctAnswer: "a",
        rationale: "O método `app.get()` é a forma correta de definir um manipulador de rota para requisições HTTP GET."
    },
    {
        question: "15. Qual é o comando SQL para selecionar todos os dados da tabela 'usuarios'?",
        answers: { a: "SELECT * FROM usuarios", b: "GET ALL FROM usuarios", c: "SELECT usuarios", d: "FIND usuarios" },
        correctAnswer: "a",
        rationale: "O comando `SELECT * FROM table_name` é a sintaxe SQL padrão para selecionar todas as colunas de uma tabela."
    },
    {
        question: "16. Como você estabelece uma conexão com o MySQL usando o Sequelize?",
        answers: { a: "new Sequelize('mysql://user:pass@host/db')", b: "Sequelize.connect('mysql://user:pass@host/db')", c: "Sequelize.authenticate()", d: "Sequelize.db.connect()" },
        correctAnswer: "a",
        rationale: "Você cria uma nova instância do Sequelize, passando a string de conexão ou um objeto de configuração com as credenciais do banco de dados."
    },
    {
        question: "17. Qual método do Sequelize é usado para criar um novo registro em um modelo?",
        answers: { a: "findOrCreate()", b: "save()", c: "create()", d: "update()" },
        correctAnswer: "c",
        rationale: "O método `create()` é usado para criar uma nova instância de um modelo e salvá-la no banco de dados em uma única operação."
    },
    {
        question: "18. No padrão MVC, o que um 'Model' representa?",
        answers: { a: "Uma representação do banco de dados", b: "A interface do usuário", c: "O controlador principal da aplicação", d: "As rotas HTTP da API" },
        correctAnswer: "a",
        rationale: "O Model é a representação do banco de dados na aplicação. Ele define a estrutura dos dados e a lógica para interagir com eles."
    },
    {
        question: "19. Qual dos seguintes não é um banco de dados relacional que o Sequelize suporta nativamente?",
        answers: { a: "MySQL", b: "PostgreSQL", c: "SQLite", d: "MongoDB" },
        correctAnswer: "d",
        rationale: "Sequelize é um ORM para bancos de dados *relacionais*. MongoDB é um banco de dados NoSQL e não é suportado pelo Sequelize."
    },
    {
        question: "20. O que é um 'template engine' ou 'mecanismo de visualização'?",
        answers: { a: "Uma ferramenta para gerenciar pacotes", b: "Um mecanismo para compilar código JavaScript", c: "Uma ferramenta que permite incorporar dados dinâmicos em arquivos HTML", d: "Um tipo de banco de dados" },
        correctAnswer: "c",
        rationale: "Mecanismos de visualização como EJS, Pug ou Handlebars permitem renderizar páginas HTML dinamicamente, inserindo dados do back-end antes de enviá-las ao navegador."
    },
    {
        question: "21. Qual é o principal benefício de usar o padrão MVC?",
        answers: { a: "Aumentar a velocidade de carregamento das páginas", b: "Separar as responsabilidades da aplicação, facilitando a manutenção", c: "Reduzir o tamanho do código do projeto", d: "Diminuir o uso de memória no servidor" },
        correctAnswer: "b",
        rationale: "O MVC promove a separação de preocupações (Separation of Concerns), tornando o código mais organizado, reutilizável e fácil de manter e depurar."
    },
    {
        question: "22. Qual dos seguintes comandos SQL é usado para modificar dados em uma tabela existente?",
        answers: { a: "INSERT", b: "DELETE", c: "UPDATE", d: "ALTER" },
        correctAnswer: "c",
        rationale: "O comando `UPDATE` é usado para modificar dados de registros existentes em uma tabela."
    },
    {
        question: "23. O que é o 'Body Parser' no contexto do Express.js?",
        answers: { a: "Um módulo para fazer requisições HTTP", b: "Um middleware para analisar os corpos das requisições HTTP", c: "Uma ferramenta para gerenciar sessões de usuário", d: "Uma biblioteca para validação de dados" },
        correctAnswer: "b",
        rationale: "O Body Parser é um middleware que analisa o corpo das requisições, geralmente em formato JSON ou URL-encoded, e o disponibiliza no objeto `req.body`."
    },
    {
        question: "24. Em Sequelize, como você define uma associação 'um para muitos' (One-to-Many)?",
        answers: { a: "Model1.belongsTo(Model2) e Model2.hasOne(Model1)", b: "Model1.hasMany(Model2) e Model2.belongsTo(Model1)", c: "Model1.hasOne(Model2) e Model2.hasMany(Model1)", d: "Model1.hasMany(Model2) e Model2.hasMany(Model1)" },
        correctAnswer: "b",
        rationale: "A associação 'hasMany' é definida no modelo 'pai' (por exemplo, um `User` tem muitos `Posts`), e 'belongsTo' é definida no modelo 'filho' (um `Post` pertence a um `User`)."
    },
    {
        question: "25. Qual das seguintes afirmações sobre o Express.js é verdadeira?",
        answers: { a: "Ele é um framework de front-end", b: "Ele é um ORM para bancos de dados", c: "Ele simplifica a criação de rotas e manipulação de requisições no Node.js", d: "Ele substitui o Node.js" },
        correctAnswer: "c",
        rationale: "Express.js é um framework que roda sobre o Node.js, facilitando a criação de aplicações web e APIs, gerenciando rotas e requisições de forma mais organizada."
    },
    {
        question: "26. O que um arquivo `.env` geralmente contém?",
        answers: { a: "Código JavaScript para o servidor", b: "Estilos CSS para as páginas web", c: "Variáveis de ambiente, como credenciais de banco de dados e chaves de API", d: "Estrutura de tabelas do banco de dados" },
        correctAnswer: "c",
        rationale: "O arquivo `.env` é usado para armazenar variáveis de ambiente sensíveis, garantindo que informações como senhas e chaves de API não fiquem expostas no código-fonte."
    },
    {
        question: "27. Qual é a função do `app.listen()` no Express.js?",
        answers: { a: "Definir as rotas da aplicação", b: "Iniciar o servidor e fazê-lo escutar em uma porta específica", c: "Conectar-se ao banco de dados", d: "Renderizar a página inicial" },
        correctAnswer: "b",
        rationale: "O método `app.listen()` é usado para vincular e escutar conexões em uma porta especificada e, opcionalmente, em um host."
    },
    {
        question: "28. No padrão MVC, onde o middleware do Express.js geralmente se encaixa?",
        answers: { a: "Na View, para manipular a renderização", b: "No Controller, antes que a lógica de negócio seja executada", c: "No Model, para validar os dados do banco", d: "Ele é uma camada separada que pode ser usada em diferentes pontos do fluxo da requisição" },
        correctAnswer: "d",
        rationale: "Middlewares são independentes e podem ser aplicados globalmente, em uma rota específica ou em um grupo de rotas, interceptando a requisição antes que ela chegue ao Controller ou após a resposta ser enviada."
    },
    {
        question: "29. Qual dos seguintes comandos SQL é usado para apagar uma tabela inteira?",
        answers: { a: "REMOVE TABLE", b: "ERASE TABLE", c: "DELETE TABLE", d: "DROP TABLE" },
        correctAnswer: "d",
        rationale: "O comando `DROP TABLE` é usado para apagar uma tabela inteira do banco de dados, incluindo sua estrutura e todos os dados contidos nela."
    },
    {
        question: "30. O que significa o acrônimo 'MVC'?",
        answers: { a: "Model-View-Controller", b: "Multiple-View-Component", c: "Main-Visual-Code", d: "Modern-Visual-Computing" },
        correctAnswer: "a",
        rationale: "MVC é um acrônimo para Model-View-Controller, um padrão de arquitetura de software para a criação de interfaces de usuário."
    },
    {
        question: "31. Analise o código abaixo. Qual será o valor de `req.params.id` para uma requisição GET para `/users/123`?",
        code: `app.get('/users/:id', (req, res) => {
    // Código aqui
});`,
        answers: { a: "undefined", b: "o objeto de requisição", c: "123", d: "o objeto de resposta" },
        correctAnswer: "c",
        rationale: "Em Express.js, `req.params` é um objeto que contém as propriedades mapeadas para os 'parâmetros de rota' nomeados. Para a rota `/users/:id`, o valor de `:id` na URL será 123."
    },
    {
        question: "32. Dado o trecho de código abaixo, qual será o output no console para uma requisição GET para `/api/produtos/5`?",
        code: `app.get('/api/produtos/:id', (req, res, next) => {
    console.log('ID do produto:', req.params.id);
    next();
}, (req, res) => {
    res.send('Processando produto ' + req.params.id);
});`,
        answers: { a: "ID do produto: undefined", b: "ID do produto: 5", c: "Error: next() not defined", d: "O código não irá funcionar" },
        correctAnswer: "b",
        rationale: "O middleware (a primeira função) será executado e irá imprimir 'ID do produto: 5' no console. A função `next()` fará com que a requisição continue para o próximo manipulador de rota."
    },
    {
        question: "33. Considere o seguinte código do Sequelize. Qual é a ação realizada pela linha `User.findAll()`?",
        code: `const { Sequelize, DataTypes } = require('sequelize');
const sequelize = new Sequelize('database', 'username', 'password', { dialect: 'mysql' });
const User = sequelize.define('User', {
    name: { type: DataTypes.STRING, allowNull: false }
});
User.findAll();`,
        answers: { a: "Cria um novo usuário no banco de dados", b: "Deleta todos os usuários da tabela", c: "Retorna todos os registros da tabela 'Users'", d: "Modifica o nome de um usuário" },
        correctAnswer: "c",
        rationale: "O método `findAll()` do Sequelize é usado para buscar todos os registros de um modelo, correspondendo à operação `SELECT * FROM ...` em SQL."
    },
    {
        question: "34. Analise o código de middleware. Qual é a sua finalidade?",
        code: `app.use((req, res, next) => {
    console.log('Uma requisição foi feita em:', Date.now());
    next();
});`,
        answers: { a: "Ele lida com erros da aplicação", b: "Ele cria uma rota para a URL base", c: "Ele registra o tempo de cada requisição no console", d: "Ele encerra a conexão com o cliente" },
        correctAnswer: "c",
        rationale: "Este middleware é global (`app.use()`), então ele será executado para todas as requisições. Ele registra o tempo atual no console, servindo como um 'logger' simples."
    },
    {
        question: "35. O que está faltando no trecho de código abaixo para que ele funcione como um controller no padrão MVC?",
        code: `exports.listarUsuarios = (req, res) => {
    // Lógica para buscar usuários no Model
    res.render('usuarios', { usuarios: dados });
};`,
        answers: { a: "A importação do Express.js", b: "A definição de uma rota para este controller", c: "A conexão com o banco de dados", d: "A lógica para estilizar a página" },
        correctAnswer: "b",
        rationale: "O trecho de código é um 'controller', mas ele precisa ser 'chamado' por uma rota no Express.js, como `app.get('/usuarios', controller.listarUsuarios)`. Sem uma rota, o código nunca será executado."
    },
    {
        question: "36. Qual método do Sequelize deve ser utilizado para buscar um registro específico pelo seu ID primário?",
        code: `// ... dentro de um controller
const produto = await Produto.???(req.params.id);`,
        answers: { a: "findByPk()", b: "findOne()", c: "findId()", d: "findOrCreate()" },
        correctAnswer: "a",
        rationale: "O método `findByPk()` (Find by Primary Key) é o método otimizado do Sequelize para buscar um único registro usando o valor da sua chave primária."
    },
    {
        question: "37. Dado o código a seguir, qual será o resultado da requisição para `/dados/exemplo`?",
        code: `app.get('/dados/:tipo', (req, res) => {
    res.send(req.params.tipo);
});`,
        answers: { a: "A string 'dados/exemplo'", b: "Um erro será gerado", c: "A string 'exemplo'", d: "A string 'dados'" },
        correctAnswer: "c",
        rationale: "A rota dinâmica `/:tipo` irá capturar o valor 'exemplo' da URL. O `req.params.tipo` acessa esse valor, e `res.send()` o envia como resposta."
    },
    {
        question: "38. Analise o trecho de código SQL. Qual é o seu propósito?",
        code: `INSERT INTO produtos (nome, preco) VALUES ('Mouse', 50);`,
        answers: { a: "Modificar o preço de um produto existente", b: "Selecionar todos os produtos", c: "Adicionar um novo produto na tabela", d: "Apagar a tabela 'produtos'" },
        correctAnswer: "c",
        rationale: "O comando `INSERT INTO` é utilizado para inserir novos registros (novas linhas) em uma tabela de um banco de dados."
    },
    {
        question: "39. No Express.js, qual dos seguintes métodos é usado para enviar um arquivo como resposta a uma requisição?",
        code: `// Dentro de uma rota
res.???('path/para/o/arquivo.html');`,
        answers: { a: "res.send()", b: "res.json()", c: "res.render()", d: "res.sendFile()" },
        correctAnswer: "d",
        rationale: "O método `res.sendFile()` é o método correto e mais seguro para enviar arquivos estáticos, como arquivos HTML, PDFs ou imagens, para o cliente."
    },
    {
        question: "40. Qual é a função da linha `res.render('profile', { user });` em um controller do MVC?",
        answers: { a: "Redirecionar o usuário para a página de perfil", b: "Enviar um objeto JSON com os dados do usuário", c: "Renderizar o template 'profile' com os dados do objeto 'user'", d: "Salvar os dados do usuário no banco de dados" },
        correctAnswer: "c",
        rationale: "O método `res.render()` é usado para renderizar um 'template' (uma view) e passar dados para que o template engine possa usá-los para construir a página HTML final."
    }
];

const quizContainer = document.getElementById('quiz');
const resultsContainer = document.getElementById('results');
const submitButton = document.getElementById('submit');

function buildQuiz() {
    const output = [];
    myQuestions.forEach((currentQuestion, questionNumber) => {
        const answers = [];
        for (letter in currentQuestion.answers) {
            answers.push(
                `<div class="form-check">
                    <input class="form-check-input" type="radio" name="question${questionNumber}" id="q${questionNumber}${letter}" value="${letter}">
                    <label class="form-check-label" for="q${questionNumber}${letter}">${currentQuestion.answers[letter]}</label>
                </div>`
            );
        }
        
        let questionContent = `<h5 class="card-title">${currentQuestion.question}</h5>`;
        if (currentQuestion.code) {
            questionContent += `<pre class="code-block"><code>${currentQuestion.code}</code></pre>`;
        }

        output.push(
            `<div class="card mb-3 question">
                <div class="card-body">
                    ${questionContent}
                    <div class="options mt-3">${answers.join('')}</div>
                </div>
            </div>`
        );
    });
    quizContainer.innerHTML = output.join('');
}

function showResults() {
    const answerContainers = quizContainer.querySelectorAll('.question');
    let numCorrect = 0;

    const resultsDiv = document.getElementById('answers');
    resultsDiv.innerHTML = '';

    myQuestions.forEach((currentQuestion, questionNumber) => {
        const answerContainer = answerContainers[questionNumber];
        const selector = `input[name=question${questionNumber}]:checked`;
        const userAnswer = (answerContainer.querySelector(selector) || {}).value;

        const resultCard = document.createElement('div');
        resultCard.classList.add('card', 'mb-3');
        const cardBody = document.createElement('div');
        cardBody.classList.add('card-body');
        
        let headerClass = '';
        if (userAnswer === currentQuestion.correctAnswer) {
            numCorrect++;
            resultCard.classList.add('border-success');
            headerClass = 'text-success';
        } else {
            resultCard.classList.add('border-danger');
            headerClass = 'text-danger';
        }
        
        cardBody.innerHTML = `
            <h5 class="card-title ${headerClass}">${currentQuestion.question}</h5>
            <p class="your-answer">Sua resposta: <span class="${userAnswer === currentQuestion.correctAnswer ? 'correct-answer' : 'incorrect-answer'}">${userAnswer ? currentQuestion.answers[userAnswer] : 'Não respondida'}</span></p>
            <p class="correct-answer">Resposta correta: ${currentQuestion.answers[currentQuestion.correctAnswer]}</p>
            <p class="rationale">Justificativa: ${currentQuestion.rationale}</p>
        `;

        resultCard.appendChild(cardBody);
        resultsDiv.appendChild(resultCard);
    });

    document.getElementById('score').innerHTML = `Você acertou ${numCorrect} de ${myQuestions.length} perguntas.`;
    resultsContainer.classList.remove('hidden');
    submitButton.style.display = 'none';
}

buildQuiz();

submitButton.addEventListener('click', showResults);