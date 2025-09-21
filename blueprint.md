
# Project Blueprint

## Overview

This document outlines the plan for creating a fully interactive blog website using Next.js and ShadcnUI. The application will feature a main page, an articles page to display all blog posts, and a simple interface for adding new articles.

## Current Plan

### 1. Initial Setup

*   **Framework:** Next.js
*   **UI:** ShadcnUI
*   **Styling:** Tailwind CSS

### 2. Core Features

*   **Articles Page:** A dedicated page at the `/articles` route to display a list of all blog articles.
*   **Add Article Functionality:** A simple form for adding new articles. Initially, articles will be stored in a local JSON file (`articles.json`).
*   **Interactive UI:** The user interface will be built with ShadcnUI components to ensure a modern and responsive design.
*   **Admin Dashboard:** A protected admin dashboard at the `/admin` route for managing articles.

### 3. Step-by-Step Implementation

1.  **Initialize ShadcnUI:** Set up ShadcnUI in the project to get access to the component library.
2.  **Create `articles.json`:** Create a local JSON file to act as a simple database for storing blog articles.
3.  **Build the Articles Page:**
    *   Create the route `src/app/articles/page.tsx`.
    *   Fetch and display the articles from `articles.json`.
4.  **Implement the "Add Article" Form:**
    *   Create a form that allows users to input a title and content for a new article.
    *   Use a Server Action to handle form submission and save the new article to `articles.json`.
5.  **Create Admin Dashboard:**
    *   Create a new route `src/app/admin/page.tsx` for the admin dashboard.
    *   Move the "add article" form to `src/app/admin/add-article/page.tsx`.
6.  **Navigation and Layout:**
    *   Update the root layout to include a navigation bar for easy access to the home and articles pages.
7.  **Styling and Design:**
    *   Apply a consistent and visually appealing design using ShadcnUI components.
