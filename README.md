# Zerodha Clone (MERN)

A full-stack clone of the Zerodha website and its Kite trading dashboard, built with MongoDB, Express, React and Node.js. It runs fully on your own computer.

> Learning project only. Prices are sample data, no real trading happens, and it is not affiliated with Zerodha.

![Home page](./Screenshot/Homepage.jpeg)
![Dashboard](./Screenshot/Dashboard.jpeg)

## Features

- Landing website: Home, About, Products, Pricing and Support pages
- Register, login and logout, with bcrypt password hashing and JWT
- Dashboard with a watchlist, holdings, positions, funds and charts
- Buy orders, saved in MongoDB for each user and listed on the Orders page
- Sample holdings and positions, added automatically on the first run

## Tech stack

| Part | Built with |
| --- | --- |
| `frontend/` (website) | React, React Router, Bootstrap |
| `dashboard/` (trading dashboard) | React, Material UI, Chart.js, Axios |
| `backend/` (API) | Node.js, Express, Mongoose, JWT, bcryptjs |
| Database | MongoDB |

## Run it locally

You need [Node.js](https://nodejs.org) and [MongoDB Community Server](https://www.mongodb.com/try/download/community), with MongoDB running.

### Windows

Download or clone this repository and double-click `start.bat`. The first run installs and builds everything, so it takes a few minutes.

### Any system

```bash
cd frontend && npm ci && npm run build
cd ../dashboard && npm ci && npm run build
cd ../backend && npm ci && node local.js
```

Then open:

| | Address |
| --- | --- |
| Website | http://localhost:3000 |
| Dashboard | http://localhost:3001 |
| API | http://localhost:3002 |

Click **Register** to create an account.

## Settings

`backend/.env` is created on the first run with a random secret. To set it yourself:

```env
PORT=3002
MONGO_URL=mongodb://127.0.0.1:27017/zerodha_clone
secret=a-long-random-string
```

The dashboard calls `http://localhost:3002`. To use another API address, set `REACT_APP_API_URL` before building it.

## API

Routes marked with a lock need the login token in the `Authorization` header.

| Method | Route | Purpose |
| --- | --- | --- |
| POST | `/user/register` | Create an account |
| POST | `/user/login` | Log in |
| GET 🔒 | `/holdings/index` | List holdings |
| GET 🔒 | `/positions/index` | List positions |
| GET 🔒 | `/orders/index` | List your orders |
| POST 🔒 | `/orders/create` | Place a buy order |

## Not built yet

- Sell orders
- Updating holdings after a buy order
- Live stock prices

## Credits

Based on [Zerodha-clone by Jenil Desai](https://github.com/Jenil-Desai/Zerodha-clone), which its README states is under the MIT License. The original follows Apna College's Delta course.

Changes in this version:

- Runs fully locally, with one-click start on Windows and automatic sample data
- Fixed the Buy window crash and the profile menu logging users out
- Orders page refreshes every 3 seconds instead of sending requests nonstop
- Passwords are no longer printed in the server log
- Works on Node.js 26
