# === ESTÁGIO 1: COMPILAÇÃO (BUILD) ===
FROM node:18-alpine AS build

# Define o diretório de trabalho
WORKDIR /app

# Copia arquivos de dependências
COPY package*.json ./

# Instala todas as dependências necessárias (Trocado npm ci por npm install devido ao espaço/lock)
RUN npm install

# Copia todo o código fonte
COPY . .

# Build da aplicação (Gera a pasta /app/dist)
RUN npm run build


# === ESTÁGIO 2: SERVIR OS ARQUIVOS (NGINX) ===
FROM nginx:alpine

# Copia os arquivos buildados do estágio anterior para o nginx
COPY --from=build /app/dist /usr/share/nginx/html

# Copia configuração customizada do nginx
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Expõe a porta 80
EXPOSE 80

# Comando para rodar o nginx
CMD ["nginx", "-g", "daemon off;"]
