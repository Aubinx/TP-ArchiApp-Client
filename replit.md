# Messagerie Web App

A simple static web application for displaying and posting messages, built as an introductory web development exercise.

## Project Structure

- `index.html` — Main page with a title banner, message list (`<ul>`), a `<textarea>`, and a send `<button>`
- `style.css` — Styling: colors, margins, backgrounds, card layout
- `script.js` — JavaScript with factorial/applique utility functions and a dynamic `update()` function that re-renders the message list on button click

## Features

- Semantic, accessible HTML5 structure using `<header>`, `<main>`, `<section>`, `<ul>`, `<label>`, etc.
- CSS styling with blue color scheme, card layout, hover effects
- JavaScript:
  - `fact(n)` — recursive factorial
  - `applique(f, tab)` — map function (applies f to each element)
  - `update(tableau)` — dynamically replaces `<ul>` contents from a messages array
  - Button click triggers `update(msgs)` to refresh the list

## Server

Static files served by `static-web-server` on port 5000.
Config: `.config/static-web-server.toml`
