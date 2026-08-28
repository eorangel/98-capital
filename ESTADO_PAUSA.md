# 98' Capital — Proyecto en pausa

**Fecha de pausa:** 28 de agosto de 2026  
**Estado:** guardado en GitHub, servicios detenidos, listo para abrir otro repositorio

---

## Resumen

| Item | Estado |
|------|--------|
| Git `main` | Sincronizado con `origin/main` |
| Último commit | `21b137c` — Document project pause state for 98 Capital MVP portal |
| Remote | https://github.com/eorangel/98-capital.git |
| Sitio en producción | https://98-capital.vercel.app |
| Portal (demo) | https://98-capital.vercel.app/login |
| Dev local `:3000` | **Detenido** |

---

## Qué contiene este repo

Un solo proyecto Next.js 16 con:

1. **Landing pública** — marketing, servicios, equipo, contacto  
2. **Portal cliente (MVP demo)** — mismo diseño navy + gold  
   - `/login` — inicio de sesión  
   - `/portal` — dashboard, portfolio, documentos, perfil  
   - `/admin` — gestión de clientes (lista + detalle)

Auth y datos de cartera son **mock** (localStorage). Pendiente conectar backend real.

---

## Credenciales demo

| Rol | Email | Password |
|-----|-------|----------|
| Cliente | `cliente@demo.com` | `demo123` |
| Admin | `admin@98capital.com` | `admin123` |

---

## Reiniciar desarrollo local

```cmd
cd "C:\Users\ERICK ORTIZ\Documents\GitHub\98-capital"
npm install
npm run dev
```

- Landing: http://localhost:3000  
- Portal: http://localhost:3000/login

Deploy a producción:

```cmd
npx vercel --prod
```

---

## Próximos pasos (cuando retomes)

1. Conectar auth real (JWT / NextAuth / proveedor SSO)  
2. Backend con datos de custodio y documentos PDF reales  
3. Enlace permanente “Client Portal” desde la landing en producción  
4. Módulos futuros: empresario, alternativos, mapa de entidades

---

## Nota

Proyecto pausado intencionalmente. Retomar desde este archivo y el README.
