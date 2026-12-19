# Palette Creative Studio — Web Programming Exam Project

## Project overview
A responsive educational website for a fictional creative studio. It presents workshops and provides guest registration and a feedback form.

## Technology stack
- HTML5: semantic page structure and accessible form labels.
- CSS3: responsive layout, design system, hover states and mobile navigation layout.
- JavaScript (ES6): navigation interaction, client-side validation and asynchronous form submission using Fetch API.
- PHP 8+: server-side validation and request handling.
- MySQL: persistent storage for guest registrations and feedback.
- PDO: parameterized SQL statements to reduce SQL injection risk.

## Run locally
1. Install a local PHP/MySQL environment (for example, XAMPP).
2. Put the project folder inside the web server document root (for XAMPP, `htdocs`).
3. Start Apache and MySQL.
4. Open phpMyAdmin and import `database.sql`.
5. Copy `php/config.example.php` to `php/config.php` and enter your local database credentials.
6. Open `http://localhost/creative_studio_project/`.

The website layout works without a database, but successful form submissions require PHP and MySQL to be configured. The contact form stores messages in the `feedback` table; it does not send email.

## Main pages/sections
Home, About, Workshops, Gallery, Guest Registration, Contact / Feedback.

## Database
`guests` stores guest profile information and selected interest.
`feedback` stores contact requests. Both tables have primary keys and creation timestamps.

## Before a real public launch
Add HTTPS, CSRF protection, rate limiting, spam protection, a privacy policy, consent retention rules and secure environment-based database credentials. Replace the example contact email with a real address.
