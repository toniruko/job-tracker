# Job Tracker

ONE OR TWO SENTENCES: WHAT DOES THE APP DO, AND WHY ARE YOU BUILDING IT?
This will be a web application one day, which tracks job applications. It can bookmark them and it tracks whether a job application is sent, offered a job or rejected and so on and so forth. Many features to come. toniruko.

**Status:** in development. The backend API comes first, the frontend follows.

## Tech stack

- Java 21, Spring Boot
- PostgreSQL, Docker
- Planned: Next.js, Tailwind CSS, shadcn/ui

## Run it locally

1. Create a `.env` file in the project root:

   ```properties
   DB_USER=your-user
   DB_PASSWORD=your-password
   ```

2. Start the database: `docker compose up -d`
3. Start the backend: `cd backend && ./mvnw spring-boot:run`

The API runs at `http://localhost:8080/api/applications`.

## License

Copyright © 2026 [@toniruko](https://github.com/toniruko). All rights reserved.

This repository intentionally has no open-source license. The code is
public for portfolio review and code inspection only. Apart from the
rights granted by GitHub's Terms of Service, you may not use, copy,
modify or distribute it without my written permission.