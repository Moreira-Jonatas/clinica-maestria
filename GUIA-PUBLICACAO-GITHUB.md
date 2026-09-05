# Guia de Publicação no GitHub Pages e Apontamento de Domínio
## Clínica Maestria (`www.clinicamaestria.com.br`)

Este guia prático ensina passo a passo como publicar o novo site da Clínica Maestria no **GitHub Pages** (100% gratuito e com HTTPS automático) e como configurar o domínio próprio sem nenhum risco para os seus e-mails.

---

## 1. Como Criar o Repositório no GitHub e Subir os Arquivos

1. Acesse sua conta no [GitHub.com](https://github.com/) e clique no botão **New repository** (ou `+` no canto superior direito).
2. Dê um nome para o repositório (exemplo: `site-clinica-maestria`).
3. Deixe o repositório como **Public** (necessário para o GitHub Pages no plano gratuito).
4. **Não marque** as opções de adicionar README ou .gitignore (eles já foram criados na sua pasta).
5. Clique em **Create repository**.

### Opção A: Subir direto pela linha de comando (Git)
Abra o terminal na pasta onde estão os arquivos e execute:
```bash
git init
git add .
git commit -m "Publicação do novo site da Clínica Maestria com SEO, GEO e CRO"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/site-clinica-maestria.git
git push -u origin main
```

### Opção B: Subir pelo navegador (arrastar e soltar)
Se preferir não usar o terminal:
1. Na tela inicial do repositório recém-criado, clique em **uploading an existing file**.
2. Arraste todos os arquivos e pastas da pasta do novo site para a página do GitHub.
3. Clique em **Commit changes**.

---

## 2. Como Ativar o GitHub Pages

1. No seu repositório no GitHub, clique na aba **Settings** (Configurações).
2. No menu lateral esquerdo, clique em **Pages** (dentro da seção *Code and automation*).
3. Na seção **Build and deployment**:
   - **Source**: Escolha `Deploy from a branch`.
   - **Branch**: Selecione `main` e a pasta `/ (root)`.
   - Clique em **Save**.
4. Na seção **Custom domain**:
   - Digite: `www.clinicamaestria.com.br` (o arquivo `CNAME` já está configurado no seu projeto).
   - Clique em **Save**.
   - Marque a caixinha **Enforce HTTPS** (o certificado SSL é emitido automaticamente em alguns minutos).

---

## 3. Configuração de DNS no Registro.br (Sem Afetar Seus E-mails)

Quando você for apontar o domínio no seu registrador (como o **Registro.br** ou Cloudflare), você **SÓ DEVE** alterar as entradas de site (**A** e **CNAME**). **NÃO altere** as entradas do tipo **MX**, **TXT** ou **SPF**, pois são elas que garantem que seus e-mails continuem funcionando normalmente!

### Entradas DNS a configurar:

| Tipo | Nome / Host | Valor / Destino |
| :--- | :--- | :--- |
| **CNAME** | `www` | `SEU-USUARIO.github.io.` |
| **A** | `@` (domínio raiz) | `185.199.108.153` |
| **A** | `@` (domínio raiz) | `185.199.109.153` |
| **A** | `@` (domínio raiz) | `185.199.110.153` |
| **A** | `@` (domínio raiz) | `185.199.111.153` |

*(Substitua `SEU-USUARIO` pelo seu nome de usuário no GitHub).*

> **Nota de Segurança:** As entradas acima pertencem aos servidores globais do GitHub com proteção DDoS e CDN mundial rápida. Após salvar no Registro.br, a propagação costuma levar entre 30 minutos e poucas horas.

---

## 4. O Que Fazer com o Google Sites Antigo?
Depois que o novo site estiver no ar no domínio `www.clinicamaestria.com.br`, o Google Sites antigo deixará de responder pelo domínio personalizado automaticamente, não havendo conflito.

---

## 5. Arquivos de Indexação por Inteligência Artificial (GEO)
O seu novo site já inclui:
- `/llms.txt`: Lido automaticamente por ferramentas como Perplexity e ChatGPT Search para aprender sobre a Dra. Rute e a clínica.
- `/llms-full.txt`: Detalhes completos sobre tratamentos de autismo, fala e especialidades.
- `/sitemap.xml`: Informa aos buscadores todas as páginas ativas.
- `Schema.org JSON-LD`: Integrado no código das páginas para garantir ricos cartões de clínica médica nas buscas.
