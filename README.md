## Mock Backend: db.json & JSON Server

This project uses [JSON Server](https://github.com/typicode/json-server) to provide a mock REST API for development and testing. The `db.json` file acts as a simple database for users and restaurants.

### How `db.json` Works
- `db.json` contains collections (arrays) such as `users` and `resturant`.
- Each collection represents a resource and is accessible via RESTful endpoints:
	- `GET    /users`      → List all users
	- `POST   /users`      → Add a new user
	- `GET    /resturant`  → List all restaurants
	- `POST   /resturant`  → Add a new restaurant
	- `PUT    /resturant/:id` → Update a restaurant
	- `DELETE /resturant/:id` → Delete a restaurant
- You can edit `db.json` directly to add, remove, or modify mock data.

### Installing JSON Server
JSON Server is already included as a dependency in this project. If you need to install it globally, run:
```
npm install -g json-server
```

### Running the Mock Backend
To start the mock backend, run:
```
npm start
```
or manually:
```
npx json-server --watch db.json
```
This will start a REST API at `http://localhost:3000` using the data in `db.json`.

### Customizing Mock Data
- Edit `db.json` to add or change users and restaurants.
- The frontend will automatically use this data for all API calls.

For more details, see the [JSON Server documentation](https://github.com/typicode/json-server).

# Restaurant Management App

This is a Vue.js-based Restaurant Management application with a mock backend using JSON Server. It features a modern UI, centralized API handling, and environment-based configuration.

## Features
- Add, update, and delete restaurants
- User authentication (login/signup)
- Responsive, modern UI
- Centralized API calls with Axios middleware
- Environment variable configuration via `.env`

## Getting Started

### 1. Clone the repository
```
git clone <repo-url>
cd resturant-management
```

### 2. Install dependencies
```
npm install
```

### 3. Configure environment variables
Create a `.env` file in the root directory (already present in this repo):
```
VUE_APP_API_BASE_URL=http://localhost:3000
VUE_APP_API_PORT=3000
```

### 4. Start the mock backend (JSON Server)
In one terminal, run:
```
npm start
```
This will start JSON Server at `http://localhost:3000` using `db.json`.

### 5. Start the frontend (Vue.js app)
In another terminal, run:
```
npm run serve
```
The app will be available at the URL shown in the terminal (usually `http://localhost:8080`).

## Usage
- Sign up or log in to access the app.
- Add, update, or delete restaurants from the Home page.
- All API calls are routed through a centralized Axios instance (`src/api.js`).

## Code Structure & Documentation

- `src/api.js`: Centralized Axios instance with request/response middleware. Reads API base URL from `.env`.
- `src/components/`: Vue components for each page/feature.
	- `HomeVue.vue`: Main dashboard, lists restaurants, delete/update actions.
	- `AddResturant.vue`: Add a new restaurant.
	- `UpdateResturant.vue`: Edit restaurant details.
	- `LoginPage.vue` / `SignUp.vue`: User authentication.
- `db.json`: Mock database for JSON Server.
- `.env`: Environment variables for API configuration.

### Example: Making an API Call
All API calls use the centralized `api` instance:
```js
import api from '../api';
// Example GET
const res = await api.get('/resturant');
// Example POST
const res = await api.post('/resturant', data);
```

## Linting & Building
```
npm run lint   # Lint and fix files
npm run build  # Build for production
```

## Customization
You can change the API port or base URL in the `.env` file as needed.

## License
MIT
