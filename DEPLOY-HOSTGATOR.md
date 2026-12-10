# Deploy Automático do GitHub para HostGator (cPanel + FTPS)

Este projeto está configurado para **exportação estática** (`output: "export"` no Next.js) com endpoint de formulário em **PHP nativo** (`public/api/contact.php`) e publicação automática via **GitHub Actions (FTPS)** sempre que houver push na branch `main`.

---

## 1. Criar uma conta FTP dedicada no cPanel da HostGator

> Recomendação de segurança: crie uma conta FTP exclusiva para o GitHub Actions em vez de usar o login principal do cPanel.

1. Acesse o **cPanel** da HostGator.
2. Em **Arquivos**, abra **Contas de FTP**.
3. Preencha:
   - **Login**: por exemplo, `deploy` (o usuário completo ficará `deploy@seudominio.com.br`).
   - **Domínio**: selecione o domínio onde o site será publicado.
   - **Senha**: gere uma senha forte e guarde com segurança.
   - **Diretório**: aponte **exatamente** para a pasta de publicação do site:
     - Domínio principal: `public_html`
     - Domínio adicional / subdomínio: a pasta exata daquele domínio (ex.: `public_html/recantocristovivo.com.br` ou `recantocristovivo.com.br`).
4. Clique em **Criar conta FTP**.
5. Na tabela de contas FTP logo abaixo, clique em **Configurar cliente de FTP** para confirmar os três dados exatos:
   - **Nome de usuário FTP** (ex.: `deploy@seudominio.com.br`)
   - **Servidor FTP** (ex.: `ftp.seudominio.com.br` ou o IP/hostname do servidor HostGator, sem `ftp://`)
   - **Porta FTP** (normalmente `21`)

---

## 2. Cadastrar os Secrets e Variables no GitHub

No repositório `brandemaa/recanto-cristo-vivo` no GitHub, acesse:
**Settings → Secrets and variables → Actions**

### Aba **Secrets → Repository secrets** (obrigatórios)

| Secret | Valor a informar | Exemplo |
| --- | --- | --- |
| `FTP_SERVER` | Servidor FTP da HostGator (sem `ftp://` ou `https://`) | `ftp.recantocristovivo.com.br` ou `br123.hostgator.com.br` |
| `FTP_USERNAME` | Usuário completo da conta FTP criada no cPanel | `deploy@recantocristovivo.com.br` |
| `FTP_PASSWORD` | Senha da conta FTP | `********` |

### Aba **Variables → Repository variables** (opcionais)

| Variable | Padrão no workflow | Quando alterar |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | `https://recantocristovivo.com.br` | Defina se o site for publicado em outro domínio ou subdomínio de testes (sem barra `/` no final), para gerar URLs canônicas, Open Graph, `sitemap.xml`, `robots.txt` e JSON-LD corretos. |
| `FTP_SERVER_DIR` | `./` | Deixe sem definir se a conta FTP já apontar diretamente para a pasta raiz do site (`public_html`). Caso contrário, informe o subcaminho terminado em `/` (ex.: `public_html/`). |
| `FTP_PORT` | `21` | Só altere se o suporte da HostGator indicar outra porta FTPS. |
| `FTP_SECURITY` | `loose` | Padrão `loose` evita falha quando o servidor FTP compartilhado usa certificado do hostname do servidor em vez do domínio próprio. Use `strict` apenas se `FTP_SERVER` for o hostname com certificado válido correspondente. |

---

## 3. Como funciona e como acionar o deploy

1. **Automático**: qualquer `push` ou *merge* na branch `main` dispara o workflow [`.github/workflows/deploy-hostgator.yml`](.github/workflows/deploy-hostgator.yml).
2. **Manual**: você também pode abrir a aba **Actions → Deploy para HostGator → Run workflow** no GitHub para publicar sob demanda.
3. O GitHub Actions executa:
   - `npm ci`
   - `npx tsc --noEmit`
   - `npm run build` (gera a pasta estática `out/`)
   - Validação de artefatos (`out/index.html`, `out/.htaccess`, `out/api/contact.php`, `out/sitemap.xml`, `out/robots.txt`)
   - Envio incremental criptografado via **FTPS** apenas dos arquivos modificados em `out/`.

> **Dica de segurança na pasta de destino:** Na primeira execução a partir de uma hospedagem já existente, confira antes no Gerenciador de Arquivos do cPanel se não há arquivos antigos/temporários em `public_html/` (ou faça um backup rápido) que não devam permanecer publicados.

---

## 4. Configurar envio de e-mails do formulário (opcional)

Sem nenhuma configuração extra, `public/api/contact.php` tenta enviar e-mails usando a função nativa `mail()` do PHP da HostGator e mantém o envio formatado pelo WhatsApp como fallback.

Se quiser usar **Resend** (maior entregabilidade) ou alterar remetente/destinatário sem versionar segredos no Git:

1. No **Gerenciador de Arquivos** do cPanel, suba **um nível acima de `public_html`** (na raiz da sua conta, ex.: `/home/seuusuario/`).
2. Crie o arquivo **`recanto-mail-config.php`** com permissão `600` (ou `640`) e o conteúdo abaixo:

```php
<?php

return [
    'RESEND_API_KEY' => 're_sua_chave_aqui', // deixe '' para usar PHP mail()
    'CONTACT_TO_EMAIL' => 'contato@recantocristovivo.com.br',
    'CONTACT_FROM_EMAIL' => 'Recanto Cristo Vivo <contato@recantocristovivo.com.br>',
];
```

> Nunca coloque chaves reais dentro do repositório ou dentro de `public_html`.

---

## 5. Vídeos `.mp4` e proteção de pastas do servidor

- Os vídeos pesados (`public/videos/*.mp4`) estão ignorados no `.gitignore`. Por padrão, eles devem ser enviados uma única vez para `public_html/videos/` pelo Gerenciador de Arquivos do cPanel.
- O workflow mantém `videos/**`, `.well-known/**` e `cgi-bin/**` na lista `exclude` do deploy, para que o GitHub Actions **não apague** os vídeos nem os arquivos de validação SSL/AutoSSL do servidor.
- O arquivo `public/.htaccess` força HTTPS (isentando `/.well-known/`), desativa listagem de diretórios, configura página `404`, adiciona cache/Gzip e aplica os headers de segurança (`X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`, `Cross-Origin-Opener-Policy`, `Permissions-Policy` e remoção de `X-Powered-By`).
