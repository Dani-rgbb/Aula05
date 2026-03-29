// app.js
const fs = require('fs');
const path = require('path');
const chalk = require('chalk');

async function main() {
  try {
    const dirPath = path.join(__dirname, 'storage');
    const filePath = path.join(dirPath, 'aula05.txt');
    const content = `Aula 05 - Manipulação de arquivos com Node.js.\n\nArquivo criado com sucesso durante a atividade final.`;

    // Verifica se a pasta existe, senão cria
    if (!fs.existsSync(dirPath)) {
      fs.mkdirSync(dirPath);
      console.log(chalk.blue('📂 Pasta "storage" criada com sucesso.'));
    } else {
      console.log(chalk.yellow('📂 Pasta "storage" já existe.'));
    }

    // Cria o arquivo e escreve o conteúdo
    await fs.promises.writeFile(filePath, content);
    console.log(chalk.green('✅ Arquivo "aula05.txt" criado com sucesso.'));

    // Lê o conteúdo do arquivo
    const data = await fs.promises.readFile(filePath, 'utf-8');
    console.log(chalk.magenta('\n📖 Conteúdo do arquivo:\n'));
    console.log(chalk.white(data));

    console.log(chalk.greenBright('\n🚀 Atividade finalizada com sucesso!'));
  } catch (error) {
    console.error(chalk.red('❌ Ocorreu um erro:'), error);
  }
}

main();

