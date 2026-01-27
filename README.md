<p align="center">
  <img src="./frontend/src/assets/imagens/logo.svg" alt="Logo do Projeto" width="160">
</p>

# 🌆 SmartCity — Sistema de Monitoramento de Sensores

Projeto desenvolvido para o **Projeto Integrador em Análise e Desenvolvimento de Sistemas**.
Este repositório contém o **frontend** desenvolvido em **React + Vite** e o **backend** desenvolvido em **Django**.

---

## 🚀 Tecnologias Utilizadas

### **Frontend**

* React
* Vite
* HTML5 / CSS3

### **Backend**

* Django
* Django REST Framework
* Python 3.10+

### **Outras Tecnologias**

* Git / GitHub

---

## 📦 Pré-requisitos

Instale antes de rodar o projeto:

### **Frontend**

* Node.js 18+

### **Backend**

* Python 3.10+
* Pip
* Virtualenv (opcional, mas recomendado)

---

## ▶️ Como Rodar o Projeto

# 🌐 Frontend (React + Vite)

Acesse a pasta do frontend:

```bash
cd frontend
```

Instale as dependências:

```bash
npm install
```

Execute o servidor de desenvolvimento:

```bash
npm run dev
```

Acesse no navegador (porta padrão do Vite):

```
http://localhost:5173
```

---

# 🖥️ Backend (Django)

Acesse a pasta do backend:

```bash
cd backend
```

Crie o ambiente virtual (opcional):

```bash
python -m venv venv
```

Ative o ambiente virtual:

* **Windows:**

```bash
venv\Scripts\activate
```

* **Linux/Mac:**

```bash
source venv/bin/activate
```

Instale as dependências:

```bash
pip install -r requirements.txt
```

Execute as migrações:

```bash
python manage.py migrate
```

Inicie o servidor:

```bash
python manage.py runserver
```

Backend disponível em:

```
http://localhost:8000
```

---
## 🔒 Login
 **Usuário:**
```
senai
```
**Senha:**
```
123
```

---

## 🗂️ Estrutura do Projeto

```
/
├── frontend/
│   ├── src/
│   │    ├── components/
│   │    ├── pages/
│   │    ├── assets/
│   │    └── main.jsx
│   └── index.html
│
└── backend/
    ├── api/
    ├── backend/
    ├── manage.py
    └── requirements.txt
```

---

## 📘 Funcionalidades

* ✔️ Monitoramento de sensores
* ✔️ Status **Ativo/Inativo** com ícones coloridos
* ✔️ Dashboard com cards informativos
* ✔️ Backend com API Django
* ✔️ Comunicação frontend ↔ backend
