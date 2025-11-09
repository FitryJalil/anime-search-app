# ChatGPT Prompts for Anime Search App

This file documents all the prompts used with ChatGPT to build, debug, and improve the Anime Search App project.

---

## 1. Initial Project Setup

**Prompt:**

> help me build an Anime Search App (step by step) - a two-page application where users can search for anime and view details. Page 1: Search page displaying results, Page 2: Detail page for selected anime, API: Jikan ([https://docs.api.jikan.moe/](https://docs.api.jikan.moe/)) API. I'm on windows pc.

---

## 2. Technical Requirements

**Prompt:**

> Technical Requirements: React 18+, hooks only, TypeScript, react-router-dom, Redux, UI library of your choice, SPA only. Must have server-side pagination, instant search with debouncing, and redux for state management.

---

## 3. Instant Search

**Prompt:**

> Instant Search Implementation: The search bar should work without requiring users to press Enter or click a button. Debounce API calls to 250ms intervals. Cancel any in-flight API requests if the user continues typing.

---

## 4. Setup Requirements

**Prompt:**

> Package Manager and Setup: MUST use npm only. Project must be runnable with `npm install` and `npm run dev`. Dev server on port 4000. Do not use environment variables.

---

## 5. Pagination Fix

**Prompt:**

> The next button becomes unresponsive after visiting details page and going back. Fix the pagination logic so that forward and backward navigation works correctly.

---

## 6. Detail Page

**Prompt:**

> Help me create the detail page with anime info: title, synopsis, rating, type, episodes, score. Include buttons to watch anime on external sites like MyAnimeList, Crunchyroll, 9anime. Handle loading and not found errors.

---

## 7. UI Improvements

**Prompt:**

> Improve the UI: modern fonts, dark mode toggle, mobile responsiveness, skeleton loading placeholders, and rating color codes consistent between search and detail pages.

---

## 8. Filters & Sorting

**Prompt:**

> Add filters for genre, type, rating, season, and sorting options by popularity, score, episodes, newest. Filters should work even when the search box is empty.

---

## 9. Error Handling

**Prompt:**

> Implement proper error handling for API requests. Handle 429 rate limit errors and show meaningful messages instead of breaking the app.

---

## 10. Hosting

**Prompt:**

> Guide me to host this project live on Netlify. Include steps for git setup, deployment, and configuring redirects for SPA routing.

---

## 11. Miscellaneous Fixes

**Prompts:**

* Fix `TypeError: can't access property "trim", query is undefined`.
* Make search results show correctly when navigating back from DetailPage.
* Align rating color codes across search and detail pages.
* Ensure filters persist and work with blank search query.

---

### Notes

* This document can be updated whenever new prompts are used with ChatGPT to modify or improve the app.
* Keep this in project root for reference and versioning.
