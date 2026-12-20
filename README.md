# Campus Lost and Found

A lost and found board for campus.

## Problem

Lost items on campus are reported in scattered chat groups, so owners rarely find them.

## Features

- Report a lost or found item with photo upload
- Search items by category and location
- Claim requests with owner verification
- Mark items as returned

## Tech stack

- Frontend: React, Vite
- Backend: Node.js, Express
- Database: MongoDB, Mongoose
- File uploads: Multer

## Architecture

React frontend calling an Express REST API. Items and claim requests are stored in MongoDB.
