GET http://localhost:8000/users/all
authorization 
            Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY5NDE0ZjJiYzE3NDdlYjFhNTA5MTNmNiIsImlhdCI6MTc2NTk2NzIxMX0.V126baZIcwiSihrniqKV1Ggif2L2HkPD4Ap5gXatrwA


GET http://localhost:8000/users/user
authorization 
            Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY5NDE0ZjJiYzE3NDdlYjFhNTA5MTNmNiIsImlhdCI6MTc2NTk2NzIxMX0.V126baZIcwiSihrniqKV1Ggif2L2HkPD4Ap5gXatrwA

    {
        "_id": "69414f2bc1747eb1a50913f6",
        "userName": "Goodbye",
        "userEmail": "World@studios.art",
        "role": "admin",
        "createdAt": "2025-12-16T12:23:07.287Z",
        "updatedAt": "2025-12-16T12:23:07.287Z",
        "__v": 0
    }

POST http://localhost:8000/ads

            authorization   
            Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY5NDE0ZjJiYzE3NDdlYjFhNTA5MTNmNiIsImlhdCI6MTc2NTk2NzIxMX0.V126baZIcwiSihrniqKV1Ggif2L2HkPD4Ap5gXatrwA


POST http://localhost:8000/users/login
        {
            "email": "World@studios.art",
            "password": "Before your eyes"
        }

        
    {
        "_id": "69414f2bc1747eb1a50913f6",
        "userName": "Goodbye",
        "userEmail": "World@studios.art",
        "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY5NDE0ZjJiYzE3NDdlYjFhNTA5MTNmNiIsImlhdCI6MTc2NTk2NzIxMX0.V126baZIcwiSihrniqKV1Ggif2L2HkPD4Ap5gXatrwA"
    }
        {
            "email": "joe@email.com",
            "password": "joe"
        }
    {
        "_id": "6942839b4f95071f5852561c",
        "userName": "Joe",
        "userEmail": "joe@email.com",
        "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY5NDI4MzliNGY5NTA3MWY1ODUyNTYxYyIsImlhdCI6MTc2NTk3MDU0OH0.7vOSE4U-h8YpTXeZNmpO2ITZAXJzB9CPKUxaW-cIe2Y"
    }
POST http://localhost:8000/users/register
(Body)
        {
            "name": "Joe",
            "email": "joe@email.com",
            "password": "joe"
        }


PUT http://localhost:8000/ads/all