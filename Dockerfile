# Étape 1 : compiler Angular avec Node 16
FROM node:16-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build

# Étape 2 : image finale, Nginx sert les fichiers compilés
FROM nginx:stable-alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist/hello-front /usr/share/nginx/html
EXPOSE 80
