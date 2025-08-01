// leitor de qr code
const qrcode = require('qrcode-terminal');
const { Client, Buttons, List, MessageMedia } = require('whatsapp-web.js'); // Mudança Buttons
const client = new Client();
// serviço de leitura do qr code
client.on('qr', qr => {
    qrcode.generate(qr, {small: true});
});
// apos isso ele diz que foi tudo certo
client.on('ready', () => {
    console.log('Tudo certo! WhatsApp conectado.');
});
// E inicializa tudo 
client.initialize();

const delay = ms => new Promise(res => setTimeout(res, ms)); // Função que usamos para criar o delay entre uma ação e outra

// Funil

client.on('message', async msg => {

    if (msg.body.match(/(Bom dia|bom dia|boa tarde|Boa tarde|Boa noite|boa noite|Reset de senha|senha|Senha|oi|Oi|Olá|olá|ola|Ola|Preciso de ajuda|oii|oiii|o)/i) && msg.from.endsWith('@c.us')) {

        const chat = await msg.getChat();

        await delay(2000); //delay de 2 segundos
        await chat.sendStateTyping(); // Simulando Digitação
        await delay(2000); //Delay de 2000 milisegundos mais conhecido como 3 segundos
        const contact = await msg.getContact(); //Pegando o contato
        const name = contact.pushname; //Pegando o nome do contato
        await client.sendMessage(msg.from,'Olá! '+ name.split(" ")[0] + ' Somos do Service Desk. Como posso ajudá-lo hoje? Por favor, digite uma das opções abaixo:\n\n1 - Reset de senha ou Desbloqueio de usuário\n2 - Falha no pedido/NF ou Falha no TEF\n3 - Falha na impressora\n4 - Outras perguntas'); //Primeira mensagem de texto
        await delay(2000); //delay de 2 segundos
        await chat.sendStateTyping(); // Simulando Digitação
        await delay(2000); //Delay de 2 segundos
    
    }


    if (msg.body !== null && msg.body === '1' && msg.from.endsWith('@c.us')) {
        const chat = await msg.getChat();


        await delay(2000); //delay de 2 segundos
        await chat.sendStateTyping(); // Simulando Digitação
        await delay(2000);
        await client.sendMessage(msg.from, 'Quer realizar seu reset de senha ou desbloqueio?\n\n*Clique neste número: >>> +55 11 5039-5700 <<< e mande um "Oi".\n\nPreencha as informações que o Bot Zaki vai pedir de acordo com o usuário que solicita o Reset ou o desbloqueio.\n\nVocê receberá um SMS com um código, envie esse código para o Bot Zaki novamente, ele dará duas opções de Reset de Senha.\n\n* Reset de Senha de Rede: Referente ao seu login utilizado para acessar os Portais da Fastshop, tais como Intranet, Sisqual, Outlook, etc.\n* Desbloqueio de Login de Rede: Referente ao seu login utilizado para acessar os Portais da Fastshop, tais como Intranet, Sisqual, Outlook, etc.\n* Reset de Senha GAN: Referente à ambas as senhas do usuário GAN.\n\nCaso haja algum problema durante o processo, favor marcar "Não" quando o Bot Zaki perguntar se resolveu o problema, e selecionar a opção de "Abrir um Chamado".');


    }

    if (msg.body !== null && msg.body === '2' && msg.from.endsWith('@c.us')) {
        const chat = await msg.getChat();


        await delay(1000); //Delay de 2000 milisegundos mais conhecido como 3 segundos
        await chat.sendStateTyping(); // Simulando Digitação
        await delay(1000);
        await client.sendMessage(msg.from, 'Responda o template abaixo por gentileza\n\nFalha no pedido/nota fiscal\n\nFilial:\nTabela:\nK do cliente:\n Pedido GAN:\nValor:\nForma de pagamento:\nPedido vtex:\nNota Fiscal:\nSérie*:\nSEU nome completo:');

        await delay(1000); //delay de 2 segundos
        await chat.sendStateTyping(); // Simulando Digitação
        await delay(1000);
        await client.sendMessage(msg.from, 'Responda o template abaixo por gentileza\n\nLançamento de TEF\n\nFilial:\nNSU Host:\nK do cliente:\nData:\nValor:\nForma de pagamento:\nSeu nome completo:\nQuantidade de Parcelas: ');
    }


    if (msg.body !== null && msg.body === '3' && msg.from.endsWith('@c.us')) {
        const chat = await msg.getChat();

        await delay(2000); //Delay de 2000 milisegundos mais conhecido como 3 segundos
        await chat.sendStateTyping(); // Simulando Digitação
        await delay(2000);
        await client.sendMessage(msg.from, 'Preenche essas informações:\n\nDescrição do problema:\nFilial:\nModelo da impressora:\nIP da impressora (caso seja Lexmark):\nSeu nome completo:\n');


    }

    if (msg.body !== null && msg.body === '4' && msg.from.endsWith('@c.us')) {
        const chat = await msg.getChat();

        await delay(2000); //Delay de 2000 milisegundos mais conhecido como 3 segundos
        await chat.sendStateTyping(); // Simulando Digitação
        await delay(2000);
        await client.sendMessage(msg.from, 'Para outras dúvidas, aguarde um de nossos analistas ou visite o Portal Fast para abrir um chamado: https://fastshop.service-now.com/sp');


    }


});