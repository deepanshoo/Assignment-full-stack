# Mini Image Gallery

A simple full-stack application for uploading, viewing, and deleting images.

## Project Structure

```
assignment/
├── backend/
│   ├── server.js          # Main File
│   ├── server.test.js     # Unit tests
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── App.js         # Main React component
│   │   ├── App.css        # Styles
│   │   └── index.js       # React entry point
│   ├── public/
│   │   └── index.html
│   └── package.json
└── README.md
```

## Getting Started

This app has two parts that work together: a backend server and a frontend web app. You'll need to run both!

### Step 1: Set Up the Backend Server

1. **Open your first terminal** and go to the backend folder:

   cd Assignment/backend

2. **Install the required packages** (only needed the first time):
   
   npm install
   

3. **Start the server**:
   
   npm start
   
   
   You should see: "Server running on http://localhost:5000"

### Step 2: Set Up the Frontend Web App

The frontend is the website users interact with.

1. **Open a second terminal** (keep the first one running) and go to the frontend folder:
   
   cd Assignment/frontend
   

2. **Install the required packages** (only needed the first time):
   
   npm install
   

3. **Start the web app**:
   
   npm start
   `
   
   ✅ Your browser should automatically open to http://localhost:3000

###  You're Ready!

Now you can:
- Upload images (JPEG/PNG, max 3MB)
- View your image gallery
- Delete images you don't want


## API Endpoints

- `POST /upload` - Upload single image
- `GET /images` - Get list of all images
- `GET /images/:id` - Get specific image data
- `DELETE /images/:id` - Delete specific image

## Testing

Run backend tests:

cd backend
npm test


## Design Choices

### Backend
- **Express.js**: Lightweight and fast web framework
- **Multer**: Handles multipart/form-data for file uploads
- **Memory Storage**: Images stored in Map for simplicity
- **UUID**: Generates unique IDs for images
- **CORS**: Enables cross-origin requests from frontend

### Frontend
- **React Hooks**: useState and useEffect for state management
- **Axios**: HTTP client with upload progress support
- **CSS Grid**: Responsive gallery layout
- **File Validation**: Client-side validation for file type and size

### Key Features
- **Progress Indicator**: Real-time upload progress
- **Responsive Design**: Works on mobile and desktop
- **Error Handling**: User-friendly error messages
- **Immediate Updates**: Gallery refreshes after upload/delete

## Limitations

- Images stored in memory (lost on server restart)
- Single file upload only
- No image optimization 

## Snapshot of frontend 

<img width="1919" height="928" alt="image" src="https://github.com/user-attachments/assets/1a543271-ec25-4e63-85f1-906d9c0651ab" />

## Snapshot of backend testing

<img width="945" height="395" alt="image" src="https://github.com/user-attachments/assets/65dd86fd-ea9c-484a-89b7-cdc39a9d5733" />

