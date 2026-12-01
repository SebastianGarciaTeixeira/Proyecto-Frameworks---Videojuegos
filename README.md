# Aplicación de videojuegos
 
Ejercicio guiado acumulativo de PAFW.
 
## Backend
Express + Prisma + SQLite (proyecto-backend/)
 
## Frontend
React + Vite (proyecto-frontend/)
 
## Desarrollo local
- Backend: copiar .env.example a .env y ejecutar npm run dev
- Frontend: copiar .env.example a .env y ejecutar npm run dev
 
## Despliegue
Las URL públicas se añadirán al finalizar el ejercicio.

## Aplicación desplegada
Backend: https://proyecto-backend-dx8z.onrender.com
Frontend:  https://proyecto-frontend-13ju.onrender.com
 
## Variables de entorno
Ver proyecto-backend/.env.example y proyecto-frontend/.env.example.
 
> Nota didáctica: el Backend gratuito usa un sistema de archivos
> efímero; SQLite no garantiza persistencia tras reinicios o
> redespliegues. Además, el servicio se suspende tras 15 minutos
> sin tráfico: la primera petición puede tardar hasta un minuto.
