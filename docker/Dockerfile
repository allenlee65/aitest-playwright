FROM mcr.microsoft.com/playwright:v1.47.0-jammy

WORKDIR /e2e

COPY package*.json ./
RUN npm ci

COPY . .

ENV BASE_URL=https://automationexercise.com

CMD ["npm","run","ci:smoke"]
