// server/index.ts
import express from "express";
import { createServer } from "http";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function iniciarServidor() {
  const app = express();
  const servidor = createServer(app);

  // Aponta para a pasta "build" gerada pelo npm run build do React
  const staticPath = process.env.NODE_ENV === "production" 
    ? path.resolve(__dirname, "public") 
    : path.resolve(__dirname, "..", "build");

  app.use(express.static(staticPath));

  // Garante que o React Router funcione corretamente se o usuário atualizar a página
  app.get("*", (_req, res) => {
    res.sendFile(path.join(staticPath, "index.html"));
  });

  const port = process.env.PORT || 3000;
  
  servidor.listen(port, () => {
    console.log(`Servidor em execução em http://localhost:${port}/`);
  });
}

iniciarServidor().catch(console.error);