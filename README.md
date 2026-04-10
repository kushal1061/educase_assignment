# EducaseIndia Assignment

A Node.js school management API built with Express and MySQL for managing school data.

## Project Overview

This is a RESTful API backend that provides endpoints to manage school information. The application uses Express.js as the web framework and MySQL2 as the database driver.

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js 5.2.1
- **Database**: MySQL
- **Database Driver**: mysql2 3.21.1

## Project Structure

```
.
├── server.js              # Main entry point
├── package.json           # Project dependencies and metadata
├── config/
│   └── db.js             # Database connection and initialization
├── controllers/
│   └── schoolController.js # Business logic for school operations
├── routes/
│   └── schoolRoutes.js    # API route definitions
└── utils/
    ├── geo.js            # Geolocation utilities
    └── validation.js     # Input validation utilities
```

## Installation

1. Clone or download the project
2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up your MySQL database and update connection settings in `config/db.js`

## Usage

Start the server:
```bash
npm start
```

The server will run on port 3000 by default, or you can specify a port using the `PORT` environment variable:
```bash
PORT=5000 npm start
```

## API Endpoints

### Add School
- **Method**: POST
- **Endpoint**: `/addSchool`
- **Description**: Add a new school to the database

### List Schools
- **Method**: GET
- **Endpoint**: `/listSchools`
- **Description**: Retrieve list of all schools

## Scripts

- `npm start` - Start the development server
- `npm test` - Run tests (not yet configured)

## Environment Variables

Create a `.env` file in the project root with the following variables:

```env
# Server Configuration
PORT=3000

# Database Configuration
DATABASE_URL=mysql://username:password@host:port/database_name
DB_CONNECTION_LIMIT=10
```

### Variable Details

| Variable | Required | Default | Description |
|----------|----------|---------|-------------|
| `PORT` | No | 3000 | Server port number |
| `DATABASE_URL` | Yes | - | MySQL connection string in format: `mysql://user:password@host:port/dbname` |
| `DB_CONNECTION_LIMIT` | No | 10 | Maximum number of concurrent database connections |

### Example `.env` file:

```env
PORT=3000
DATABASE_URL=mysql://root:password123@localhost:3306/educase_schools
DB_CONNECTION_LIMIT=10
```

## Configuration

Database connection settings are managed through the `DATABASE_URL` environment variable. The application parses this URL to extract:
- Host
- Username
- Password
- Database name
- Port

## License

ISC
