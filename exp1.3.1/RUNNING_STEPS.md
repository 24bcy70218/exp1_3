# JWT Authentication Project - Running Steps

## Requirements
- Node.js
- MongoDB

## Install dependencies
npm install

## Configure
Edit .env:
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
PORT=5000

## Start MongoDB
sudo systemctl start mongod

## Run
node server.js

## Test
Register:
POST /api/auth/register

Login:
POST /api/auth/login

Use returned JWT in:
Authorization: Bearer <token>
