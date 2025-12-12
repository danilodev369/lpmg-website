# LPMG Website - Guia de Deploy e Setup

## Informações Gerais

Este é o website da LPMG, desenvolvido com React + Vite + TailwindCSS.

**Status:** ✅ Pronto para Produção
**Data de Conclusão:** 10 de Dezembro de 2025

## Correções Implementadas

Veja o arquivo `CORREÇÕES_REALIZADAS.md` para detalhes completos sobre todas as correções.

### Principais Correções:
1. ✅ Galeria de imagens carregando automaticamente
2. ✅ Blog com conteúdo funcional e navegação
3. ✅ Formulário de Contato enviando para Formspree
4. ✅ Quiz enviando respostas para Formspree
5. ✅ Build otimizado e pronto para produção

## Pré-requisitos

- Node.js 18+ (recomendado 20+)
- pnpm 10.4.1+

## Setup Local

### 1. Instalar Dependências
```bash
pnpm install
```

### 2. Desenvolvimento
```bash
pnpm dev
```
O site estará disponível em `http://localhost:5173`

### 3. Build para Produção
```bash
pnpm build
```

Os arquivos prontos para produção estarão em `dist/`

## Deploy em Produção

### Opção 1: Vercel (Recomendado)
```bash
npm i -g vercel
vercel
```

### Opção 2: Netlify
```bash
npm i -g netlify-cli
netlify deploy --prod --dir=dist
```

### Opção 3: Servidor Próprio (Nginx)

1. Build o projeto:
```bash
pnpm build
```

2. Copie o conteúdo de `dist/` para seu servidor:
```bash
scp -r dist/* usuario@seu-servidor:/var/www/lpmg/
```

3. Configure Nginx:
```nginx
server {
    listen 80;
    server_name seu-dominio.com;

    root /var/www/lpmg;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    # Cache de assets
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf|eot)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    # Não cachear HTML
    location ~* \.html$ {
        expires -1;
        add_header Cache-Control "public, must-revalidate, proxy-revalidate";
    }
}
```

4. Reinicie Nginx:
```bash
sudo systemctl restart nginx
```

### Opção 4: Servidor Próprio (Apache)

1. Build o projeto:
```bash
pnpm build
```

2. Copie para seu servidor:
```bash
scp -r dist/* usuario@seu-servidor:/var/www/lpmg/
```

3. Configure Apache (.htaccess):
```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /index.html [L]
</IfModule>

# Cache
<IfModule mod_expires.c>
  ExpiresActive On
  ExpiresByType text/html "access plus 0 seconds"
  ExpiresByType text/css "access plus 1 year"
  ExpiresByType application/javascript "access plus 1 year"
  ExpiresByType image/jpeg "access plus 1 year"
  ExpiresByType image/png "access plus 1 year"
  ExpiresByType image/gif "access plus 1 year"
</IfModule>
```

## Estrutura do Projeto

```
lpmg-website/
├── src/
│   ├── components/
│   │   ├── Blog.jsx              # Componente do blog
│   │   ├── BlogArticle.jsx        # Página de artigo individual
│   │   ├── Contact.jsx            # Formulário de contato
│   │   ├── Gallery.jsx            # Galeria de imagens
│   │   ├── Quiz.jsx               # Quiz de diagnóstico
│   │   └── ... (outros componentes)
│   ├── App.jsx                    # Componente principal
│   └── main.jsx                   # Entry point
├── public/
│   └── gallery/                   # Diretórios de imagens
│       ├── instalacoes-da-empresa/
│       ├── equipe-em-acao/
│       ├── laboratorio-de-testes/
│       ├── vista-aerea-da-fabrica/
│       └── certificados-e-premios/
├── dist/                          # Build de produção (gerado)
├── package.json
├── vite.config.js
└── index.html
```

## Adicionando Imagens à Galeria

Para adicionar imagens aos álbuns:

1. Coloque as imagens nos diretórios correspondentes:
   - `public/gallery/instalacoes-da-empresa/`
   - `public/gallery/equipe-em-acao/`
   - `public/gallery/laboratorio-de-testes/`
   - `public/gallery/vista-aerea-da-fabrica/`
   - `public/gallery/certificados-e-premios/`

2. As imagens serão carregadas automaticamente quando o usuário clicar no álbum

3. Nomes suportados: `1.jpeg`, `2.jpeg`, `3.jpeg`, etc. (ou .jpg, .png, .gif, .webp)

## Adicionando Novos Artigos ao Blog

Para adicionar novos artigos:

1. Abra `src/components/BlogArticle.jsx`
2. Adicione um novo artigo ao objeto `articles`:
```javascript
'novo-artigo': {
  title: 'Título do Artigo',
  category: 'Categoria',
  date: '10 Dez 2024',
  author: 'Equipe LPMG',
  image: '📝',
  color: 'from-blue-500 to-cyan-500',
  content: `<h2>Título</h2><p>Conteúdo em HTML...</p>`
}
```

3. Adicione um novo card em `src/components/Blog.jsx`:
```javascript
{
  id: 'novo-artigo',
  title: 'Título do Artigo',
  excerpt: 'Resumo do artigo...',
  category: 'Categoria',
  date: '10 Dez 2024',
  author: 'Equipe LPMG',
  image: '📝',
  color: 'from-blue-500 to-cyan-500'
}
```

4. Build e deploy:
```bash
pnpm build
```

## Variáveis de Ambiente

Nenhuma variável de ambiente é necessária para o frontend. O Formspree está configurado com o ID público `meonglpy`.

## Troubleshooting

### Problema: Imagens não carregam
- Verifique se as imagens estão em `public/gallery/`
- Certifique-se de que o build foi executado: `pnpm build`
- Limpe o cache do navegador

### Problema: Formulários não enviam
- Verifique se o Formspree está acessível
- Verifique o console do navegador para erros
- Certifique-se de que o formulário tem todos os campos obrigatórios preenchidos

### Problema: Blog não mostra artigos
- Verifique se `BlogArticle.jsx` tem os artigos definidos
- Certifique-se de que o ID do artigo está correto
- Limpe o cache e recarregue a página

### Problema: Build falha
```bash
# Limpe tudo e reinstale
rm -rf node_modules dist
pnpm install
pnpm build
```

## Performance

O site está otimizado para performance:
- CSS minificado (~18KB gzip)
- JavaScript minificado (~131KB gzip)
- Imagens otimizadas
- Cache de assets configurado
- Lazy loading de componentes

## Segurança

- Nenhuma chave sensível no código
- Formspree protege dados do formulário
- CORS configurado corretamente
- Headers de segurança recomendados

## Suporte

Para dúvidas ou problemas, verifique:
1. `CORREÇÕES_REALIZADAS.md` - Detalhes técnicos
2. Console do navegador - Erros JavaScript
3. Network tab - Requisições HTTP
4. Formspree dashboard - Status dos formulários

## Licença

Propriedade da LPMG - Zincagem e Tratamento de Superfícies

---

**Última atualização:** 10 de Dezembro de 2025
