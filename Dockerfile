FROM node:lts-alpine
LABEL org.opencontainers.image.source=https://github.com/meekor/meekor-be
WORKDIR /usr/src/app
COPY ["package.json", "./"]
RUN npm install --silent --production
COPY ["prisma", "./prisma"]
# RUN npx prisma migrate deploy
# RUN npx prisma generate
COPY . .
EXPOSE 3000
RUN npm run build
CMD ["npm", "run", "deploy-start"]