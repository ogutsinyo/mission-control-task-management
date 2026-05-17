# 1. Buat project root
mkdir mission-control && cd mission-control

# 2. Backend
mkdir backend && cd backend
npm init -y
npm i express cors dotenv bcrypt jsonwebtoken socket.io
npm i -D typescript @types/node @types/express @types/cors ts-node
npx tsc --init
npx prisma init
cd ..

# 3. Frontend
npm create vite@latest frontend -- --template react-ts
cd frontend
npm install axios recharts zustand socket.io-client
cd ..