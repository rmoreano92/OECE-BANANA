# Etapa 1: Construcción de la aplicación Angular
FROM node:22.12.0-alpine AS build

# Establece el directorio de trabajo en /app
WORKDIR /app

# Copia el package.json y package-lock.json p
COPY package*.json ./

# Instala las dependencias de la aplicación
#RUN npm install
RUN npm ci --force
# Copia el código de la aplicación
COPY . .

# Compila la aplicación Angular
RUN npx ng build --configuration production --base-href=/fup
#RUN npm run build --configuration=development

# Etapa 2: Configuración de NGINX para servir la aplicación
FROM nginx:alpine-slim

# Copia el archivo de configuración de NGINX
COPY nginx.conf /etc/nginx/nginx.conf

# Copia los archivos compilados de la aplicación Angular al directorio predeterminado de NGINX
COPY --from=build /app/dist/gestion-fup-ui/browser /usr/share/nginx/html/fup

# Expone el puerto 80 para servir la aplicación
EXPOSE 80

# Inicia el servidor NGINX
CMD ["nginx", "-g", "daemon off;"]