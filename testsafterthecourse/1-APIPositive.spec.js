import { request, test, expect } from "@playwright/test";
import fs from 'fs';

test("All Positive API tests for eventhub", async ({browser})=>
    {
        const apiContext = await request.newContext();
        const context = await browser.newContext();
        const page = await context.newPage();
        let i = "00001";

        // Function to read and update the counter value
        function getNextCounter() {
            const counterFile = 'counter.json';
            let counter = 2; // Default value if the file doesn't exist

            if (fs.existsSync(counterFile)) {
                const data = fs.readFileSync(counterFile, 'utf-8');
                counter = parseInt(data, 10) + 1;
            }

            fs.writeFileSync(counterFile, counter.toString(), 'utf-8');
            return counter.toString().padStart(5, '0'); // Ensure the counter is always 5 digits
        }

        // Update the test to use the dynamic counter value
        i = getNextCounter();

        // Register
        const register = await apiContext.post("https://api.eventhub.rahulshettyacademy.com/api/auth/register", 
            {
                data: 
                {
                    "email": "student"+i+"@gmail.com",
                    "password": "secret123"
                }
            }
        )
        expect(register).toBeTruthy();
        const registerResponse = await register.json();
        const email = registerResponse.user.email;
        const password = "secret123";
        console.log(registerResponse);



        // Login
        const login = await apiContext.post("https://api.eventhub.rahulshettyacademy.com/api/auth/login", 
            {
                data:
                {
                    "email": email,
                    "password": password
                }
            }
        )
        expect(login).toBeTruthy();
        const loginResponse = await login.json();
        console.log(loginResponse);

        // Get Authorization
        const authorization = await apiContext.get("https://api.eventhub.rahulshettyacademy.com/api/auth/me", 
            {
                headers:
                {
                    'Authorization': `Bearer ${loginResponse.token}`
                }
            }
        )
        expect(authorization).toBeTruthy();
        const authorizationResponse = await authorization.json();
        console.log(authorizationResponse);

        // Get Events
        const event = await apiContext.get("https://api.eventhub.rahulshettyacademy.com/api/events", 
            {
                headers:
                {
                    'Authorization': `Bearer ${loginResponse.token}`
                }
            }
        )
        expect(event).toBeTruthy();
        const eventResponse = await event.json();
        console.log(eventResponse);

        // Create Event
        const createEvent = await apiContext.post("https://api.eventhub.rahulshettyacademy.com/api/events", 
            {
                headers:
                {
                    'Authorization': `Bearer ${loginResponse.token}`
                },
                data:
                {
                    "title": "Test Event "+i,
                    "description": "Test Conference",
                    "category": "Conference",
                    "venue": "Test International Centre",
                    "city": "Delhi",
                    "eventDate": "2026-06-15T09:00:00.000Z",
                    "price": 1500,
                    "totalSeats": 500,
                    "imageUrl": "https://example.com/banner.jpg"
                }
            }
        )
        expect(createEvent).toBeTruthy();
        const createEventResponse = await createEvent.json();
        const eventId = createEventResponse.data.id;
        console.log(createEventResponse);

        // Get Event by ID
        const getEventById = await apiContext.get(`https://api.eventhub.rahulshettyacademy.com/api/events/${eventId}`,
            {
                headers:
                {
                    'Authorization': `Bearer ${loginResponse.token}`
                }
            }
        )
        expect(getEventById).toBeTruthy();
        const getEventByIdResponse = await getEventById.json();
        console.log(getEventByIdResponse);

        // Update Event
        const updateEvent = await apiContext.put(`https://api.eventhub.rahulshettyacademy.com/api/events/${eventId}`,
            {
                headers:
                {
                    'Authorization': `Bearer ${loginResponse.token}`
                },
                data:
                {
                    "title": "Test Event Updated "+i,
                    "description": "Test Conference",
                    "category": "Conference",
                    "venue": "Test International Centre",
                    "city": "Delhi",
                    "eventDate": "2026-06-15T09:00:00.000Z",
                    "price": 1500,
                    "totalSeats": 500,
                    "imageUrl": "https://example.com/banner.jpg"
                }

            }
        )
        expect(updateEvent).toBeTruthy();
        const updateEventResponse = await updateEvent.json();
        console.log(updateEventResponse);

    }
)