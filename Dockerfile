# Stage 1: Build the React frontend
FROM node:18-alpine AS build
WORKDIR /app/client
COPY client/package.json client/package-lock.json ./
RUN npm install
COPY client/ ./
RUN npm run build

# Stage 2: Final image
FROM python:3.11-slim
WORKDIR /app
COPY --from=build /app/client/dist /app/server/static
COPY server/ /app/server/
RUN pip install --no-cache-dir -r /app/server/requirements.txt
EXPOSE 8080
CMD ["uvicorn", "server.main:app", "--host", "0.0.0.0", "--port", "8080"]
