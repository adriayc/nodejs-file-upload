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
        + Express-Fileupload
            $ npm i express-fileupload
        + Cloudinary
            $ npm i cloudinary

    - Uninstall dependencies
        + Uninstall a single dependency
            $ npm uninstall {{PACKAGE-NAME}}
        + Uninstall a dev dependency
            $ npm uninstall {{PACKAGE_NAME}} --save-dev

* Postman
    - Create Workspace > Black workspace | Click 'Next' > Name: Ax2cDev | Select workspace type: Internal | Click 'Create'
        + Create New Collection > Blank Collection > Name: file-upload
            * Add a request > Name: Get All Products | GET: http://localhost:3000/api/v1/products | Click 'Send'
    
    - Variables in this request > Globals
        > URL         http://localhost:3000/

    - HTTP request
        * Products
            + Create Product
                > POST: {{URL}}/products                            => Click 'Send'
                    > Body > Row > JSON
                        {
                            "name": "product name",
                            "price": 300
                            "image": "image.img"
                        }
            + Get All Products
                > GET: {{URL}}/Products                             => Click 'Send'
            + Upload Image
                > POST: {{URL}}/products/uploads                    => Click 'Send'
                    > Body > form-data
                        KEY: image          ›File   VALUE: Select files... 'file.jpeg|jpg|png'

* Cloudinary
    - Show access keys (Settings > API Keys)
    - Show images (Assets > Folders)
        + Create new folder (Create a folder)
            > Enter the folder name... 'file-upload'