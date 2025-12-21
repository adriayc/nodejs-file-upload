FILE/IMAGE UPLOAD [Node.js, Express.js and MongoDB (Mongoose)]

* Get started with the app (Backend API) 
    - Initialize the project
        $ npm init
            > package name: (file-upload) ENTER
            > version: (1.0.0)
            > description: File/Image Upload
            > entry point: (index.js) app.js
            > test command: ENTER
            > git repository: ENTER
            > keywords: ENTER
            > author: Adriano Ayala
            > license: (ISC) ENTER
            > Is this OK? (yes) yes
        $ npm init -y   // Initializes by default

        $ npm install               // Download and install dependencies (package)
        $ npm run start             // Run the app
        $ npm install && npm start  // Install dependencies and run the app

    - Install dependencies
        + Express
            $ npm install express
            $ npm install express@4.16.2 // support for express-async-errors
        + Nodemon
            $ npm install --save-dev nodemon
        + Dotenv
            $ npm install dotenv
        + HTTP Status Codes
            $ npm i http-status-codes
        + ExpressJS Async Errors
            $ npm i express-async-errors // support for express@4.16.2
        + Mongoose
            $ npm install mongoose

    - Uninstall dependencies
        + Uninstall a single dependency
            $ npm uninstall {{PACKAGE-NAME}}
        + Uninstall a dev dependency
            $ npm uninstall {{PACKAGE_NAME}} --save-dev
            
