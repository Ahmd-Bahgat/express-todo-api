# Express Todo API 

A complete RESTful API for Todo List management built with modern JavaScript stack.

![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![Zod](https://img.shields.io/badge/Zod-3068B7?style=for-the-badge)

##  Features

- ✅ **Complete CRUD operations** for tasks
- ✅ **Type-safe validation** with Zod schemas
- ✅ **Multiple database options**: MongoDB Atlas, Local MongoDB, or In-memory DB
- ✅ **Error handling middleware** with proper status codes
- ✅ **Environment-based configuration**
- ✅ **RESTful API design** best practices
- ✅ **Arabic and English support** in responses

##  Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose ODM
- **Validation**: Zod
- **Development**: Nodemon, dotenv
- **Testing**: Can be tested with Postman/curl

##  Installation

```bash
# Clone the repository
git clone https://github.com/Ahmd-Bahgat/express-todo-api.git

# Navigate to project
cd express-todo-api

# Install dependencies
npm install

# Setup environment variables
cp .env.example .env
# Edit .env file with your configuration

# Start development server
npm run dev
