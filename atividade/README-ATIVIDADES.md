# 🐱 Galeria de Gatos - Atividades 1 a 10

## Como Usar? 

### 1️⃣ **Abrir a Página**
- Abra o arquivo `index.html` no navegador
- Você verá uma galeria de gatos bonita

---

## 🎯 As 10 Atividades

### **ATIVIDADE 1** ✅
- Criar um `<div id="gatos">`
- **Status:** Pronto! O div já existe no HTML

### **ATIVIDADE 2** ✅
- Mapear os gatos dentro do div
- Mostrar **imagem** + **raça**
- **Como funciona:** 
  - `map()` transforma cada gato em HTML
  - `join('')` une tudo em uma string
  - `innerHTML` coloca no HTML

### **ATIVIDADE 3** ✅
- Clicar em um gato = mostra alerta
- Mostra: **Origem**, **Ano de Reconhecimento**, **Temperamento**
- **Como funciona:**
  - `addEventListener('click', ...)` pega o clique
  - `alert()` mostra uma janela com as informações

### **ATIVIDADE 4** 🔴
- Botão para pintar de **VERMELHO**
- Gatos que **SOLTAM PELO** ficam vermelhos
- **Como funciona:**
  - `filter()` com `soltaPelo === true`
  - `classList.add('vermelho')` adiciona a cor

### **ATIVIDADE 5** 🔵
- Botão para pintar de **AZUL**
- Gatos de origem **ESTADOS UNIDOS** ficam azuis
- **Como funciona:**
  - `filter()` com `origem === 'Estados Unidos'`
  - Mesma lógica do 4

### **ATIVIDADE 6** 🟣
- Campo de texto + Botão **FILTRAR**
- Digita algo e gatos com esse texto ficam **ROXOS**
- Procura em: **Raça**, **Origem**, **Temperamento**
- **Case-insensitive:** `toLowerCase()` + `includes()`
- **Como funciona:**
  - `toLowerCase()` = ignora maiúsculas
  - `includes()` = procura o texto dentro

### **ATIVIDADE 7** 📊 (Console)
- Filtrar gatos reconhecidos **DEPOIS DE 2000**
- **Ver em:** Abra o navegador (F12) → Console
- **Como funciona:**
  ```javascript
  catCatalog.filter(gato => gato.anoReconhecimento > 2000)
  ```

### **ATIVIDADE 8** 📊 (Console)
- Calcular a **MÉDIA** dos anos de reconhecimento
- **Ver em:** Console (F12)
- **Como funciona:**
  ```javascript
  catCatalog.reduce((soma, gato) => soma + gato.anoReconhecimento, 0) / catCatalog.length
  ```

### **ATIVIDADE 9** 📊 (Console)
- Contar gatos que:
  - **NÃO** são dos **Estados Unidos**
  - **E NÃO** soltam pelo
- **Ver em:** Console (F12)
- **Como funciona:**
  ```javascript
  catCatalog.filter(gato => gato.origem !== 'Estados Unidos' && !gato.soltaPelo)
  ```

### **ATIVIDADE 10** ❌ (Opcional)
- `prompt()` pergunta qual gato ver
- Redireciona para a imagem
- **Como testar:** Descomente a linha no `script.js`

---

## 🔧 Métodos Usados

### ✅ Permitido (conforme requisitos)
- `map()` - Transforma elementos
- `filter()` - Escolhe elementos
- `reduce()` - Soma/acumula
- `find()` - Acha um elemento
- `forEach()` - Percorre (só para addEventListener)
- `join()` - Une strings
- `toLowerCase()` - Minúsculas
- `includes()` - Procura texto

### ❌ **PROIBIDO**
- `for`, `while` - Usamos `map`, `filter`, `forEach`
- `if`, `else`, `switch` - Usamos operadores ternários e `&&`
- Variáveis com `let` - Usamos `const`

---

## 🧪 Como Testar?

### No Navegador:
1. Abra `index.html`
2. Clique nos botões de cor
3. Digite no campo de filtro
4. Clique em um gato para ver informações

### No Console (F12):
```
Ctrl + Shift + J  (ou Cmd + Option + J no Mac)
→ Vai mostrar os dados das atividades 7, 8 e 9
```

---

## 📂 Arquivos

| Arquivo | O que faz |
|---------|----------|
| `index.html` | Estrutura da página |
| `style.css` | Cores e layout |
| `script.js` | Lógica (as 10 atividades) |

---

## 🎨 Cores Usadas

| Cor | Quando ativa |
|-----|-------------|
| 🔴 Vermelho | Gatos que soltam pelo (Atividade 4) |
| 🔵 Azul | Gatos dos EUA (Atividade 5) |
| 🟣 Roxo | Resultado do filtro (Atividade 6) |

---

**Tudo pronto para testar! 🎉**
