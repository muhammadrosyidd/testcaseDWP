# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

1.Clone repository ke dalam device anda

2.Buka folder dan buka terminal lalu jalankan
  ```
  npm install
  ```

3.Jalankan mock API server lokal menggunakan JSON Server
  ```
  npx json-server --watch db.json --port 5000
  ```
4.Jalankan aplikasi dengan perintah
  ```
  npm run dev
  ```
5.Selesai, aplikasi bisa dijalankan
