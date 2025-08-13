# Project Setup Guide

## 1. Clone the Repository
```bash
git clone https://github.com/Mohitjangid097/async-job-aggregator.git
cd async-job-aggregator
```

## 2. Install Dependencies
Make sure you have **Node.js (v18+)** and **npm** installed.

```bash
npm install
```

## 3. Configure Environment Variables
Create a `.env` file in the project root:

```env
PORT=3000
DATABASE_FILE=./data/jobs.sqlite
```

## 4. Run the Application
To start the backend server:

```bash
npm run dev
```

For production:

```bash
npm start
```

## 5. Run Tests
Make sure **Jest** is installed and then:

```bash
npm test
```

## 6. Tech Stack
- **Node.js + Express** — REST API framework  
- **Cheerio** — Fast HTML parsing for static pages  
- **Puppeteer** — Browser automation for dynamic pages  
- **SQLite** — Database storage  
- **Jest** — Testing framework
 