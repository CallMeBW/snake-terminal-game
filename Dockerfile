FROM node:16.13.1
RUN npm install -g npm@8.3.0
COPY src /app/src
COPY package.json /app
WORKDIR /app
CMD "npm" "start"