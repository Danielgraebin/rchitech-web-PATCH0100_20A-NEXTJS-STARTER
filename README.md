# Arquitech Web (Powered by Orkio)

Next.js app dedicada para a Arquitech (landing + auth + wizard).

## Rodar local
```bash
npm i
cp .env.example .env.local
npm run dev
```

## Deploy Railway (Dockerfile)
- Suba este zip como novo serviço Web
- Variáveis (Raw):
  - PORT=3000
  - NEXT_PUBLIC_ORKIO_API_BASE_URL=https://SUA-API.up.railway.app
  - NEXT_PUBLIC_TENANT_DEFAULT=public
