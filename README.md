# 🧩 Custom Card Component in React + GrapesJS

## 📘 Overview
This project demonstrates how to integrate **GrapesJS** (a drag-and-drop HTML builder) inside a **React + TypeScript + Vite** application.  
It includes a **Custom Card Component** that users can drag into the canvas and fully customize via GrapesJS traits.

---

## 🚀 Features
- Built with **React + TypeScript + Vite**
- Integrated **GrapesJS** drag-and-drop editor
- **Custom Card Component** with:
  - Editable Image URL  
  - Editable Title  
  - Editable Description  
  - Editable Button Label  
  - Editable Button Link
- **Responsive layout** (mobile-friendly)
- **Export to HTML** functionality — allows users to download their design as an `.html` file

---

## 🧱 Custom Card Structure

```html
<div class="custom-card">
  <img src="https://via.placeholder.com/300x150" alt="Card Image" />
  <h3>Card Title</h3>
  <p>Card description goes here...</p>
  <a href="#" class="btn">Click Me</a>
</div>
