# 💻 Alumni Hub

### Everything you learned. Everything you need to revisit.
Alumni Hub is a centralised learning resource platform built for Dev Academy graduates.
It helps alumni quickly revisit concepts and find learning materials from their time at Dev Academy, all in one place.

Instead of hunting through the handbook, Miro, YouTube and GitHub, Alumni Hub brings lessons and their associated resources together so you can refresh your knowledge whenever you need it.

### ✨ Features
- 🔎 Search lessons – Find lessons by keyword.
- 📚 Browse units – Explore the course units and their lessons in order.
- 🔗 Centralised resources – Access the student handbook pages, lecture recordings, class code, challenges and additional learning resources from each lesson.
- 🏠 Continue learning – Pick up where you left off with your last viewed lesson.

### 🚀 Installation

Clone this repository
```
git clone [your-project-ssh-address]
cd [your-project-name]
```

Install dependencies
```
npm install
```

Run database migrations
```
npm run knex migrate:latest
```

Run database seeds
```
npm run knex seed:run
```

Run dev servers
```
npm run dev 
```

### Development Servers 
Once running, you can access:
- Server: [http://localhost:3000](http://localhost:3000)
- Client: [http://localhost:5173](http://localhost:5173).

### Tech Stack
Frontend: 
- React and TypeScript​
- React Router​
- TanStack Query​
- Tailwind CSS​

Backend: 
- Express​
- Knex​
- SQLite3 ​
- Auth0 (coming soon)

Other: 
- Vitest​
- ESLint and Prettier
- GitHub Actions ​​
- GitHub Projects ​

### Future Development 
We don't want to stop here. Let's keep building
- [ ] Review the seed data​ - Check every unit, lesson, lecture and link is correct.​
- [ ] Add lecture slides​ - Show each lecture’s slides next to its recording.​
- [ ] Expand application structure - Bump to our agreed MVP 2.
- [ ] Authentication ​- Allow Dev Academy alumni to access restricted lecture recordings​.
- [ ] Personal notes​ - Let alumni save their own notes on any lesson.
- [ ] Change cohort - Feature to select your cohort which would change GitHub links and cohort naming​.​

### Contributors
This project was a group project as part of Dev Academy Aotearoa. 

- [@joshuafoleynz](https://github.com/joshuafoleynz)
- [@HannahWLS](https://github.com/HannahWLS)
- [@samuel-tiller](https://github.com/samuel-tiller)
- [@lance-mafi](https://github.com/lance-mafi)
