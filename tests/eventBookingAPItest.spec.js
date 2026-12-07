const {test, expect, request} = require('@playwright/test');

test ('eventBookingNetworkAPI', async ({page}) => {
    const baseURL = "https://eventhub.rahulshettyacademy.com";
    const username= "abcdddd@gmail.com";
    const passsword = "P@ssw0rd";
    const allEvents = page.locator("article[data-testid='event-card']");

    await page.goto(baseURL+"/login");
    await page.getByPlaceholder("you@email.com").fill(username);
    await page.getByLabel("Password").fill(passsword);
    await page.locator("#login-btn").click();

    const fakeRespopnse = {
    "success": true,
    "data": [
        {
            "id": 3,
            "title": "Dilli Diwali Mela",
            "description": "Celebrate the Festival of Lights at the grandest Diwali Mela in North India. Enjoy 200+ stalls of artisanal crafts, street food, folk performances, fireworks, and cultural showcases spanning three vibrant evenings.",
            "category": "Festival",
            "venue": "Pragati Maidan Exhibition Grounds",
            "city": "Delhi",
            "eventDate": "2026-10-20T17:00:00.000Z",
            "price": "300",
            "totalSeats": 10000,
            "availableSeats": 8,
            "imageUrl": "https://images.unsplash.com/photo-1605810230434-7631ac76ec81?w=800",
            "isStatic": true,
            "userId": null,
            "createdAt": "2026-02-22T23:03:37.680Z",
            "updatedAt": "2026-05-29T05:44:25.067Z"
        },
        {
            "id": 2,
            "title": "Hollywood Monsoon Night — Los Angeles",
            "description": "An unforgettable evening of live music performed by A-list playback singers under the open Mumbai sky. Featuring chart-toppers from the last three decades with a stunning light show and pyrotechnics.",
            "category": "Concert",
            "venue": "Dome, NSCI SVP Stadium, Worli",
            "city": "Los Angeles",
            "eventDate": "2026-07-11T19:00:00.000Z",
            "price": "2500",
            "totalSeats": 3000,
            "availableSeats": 8,
            "imageUrl": "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?w=800",
            "isStatic": true,
            "userId": null,
            "createdAt": "2026-02-22T23:03:37.669Z",
            "updatedAt": "2026-07-07T06:33:50.248Z"
        },
        {
            "id": 1,
            "title": "World Tech Summit",
            "description": "A premier technology conference bringing together 500+ industry leaders, startup founders, and engineers for two days of keynotes, workshops, and networking. Topics include AI/ML, cloud infrastructure, DevSecOps, and the future of the Indian tech ecosystem.",
            "category": "Conference",
            "venue": "Hyderabad, Hitech city",
            "city": "Hyderabad",
            "eventDate": "2026-04-18T09:00:00.000Z",
            "price": "1500",
            "totalSeats": 500,
            "availableSeats": 8,
            "imageUrl": "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800",
            "isStatic": true,
            "userId": null,
            "createdAt": "2026-02-22T23:03:37.659Z",
            "updatedAt": "2026-05-23T06:57:02.677Z"
        },
        {
            "id": 17233,
            "title": "Party on 04172026",
            "description": "Party on 04172026",
            "category": "Conference",
            "venue": "Chennai Main Street",
            "city": "Chennai",
            "eventDate": "2026-04-17T17:30:00.000Z",
            "price": "50",
            "totalSeats": 50,
            "availableSeats": 49,
            "imageUrl": null,
            "isStatic": false,
            "userId": 3490,
            "createdAt": "2026-04-12T11:26:10.585Z",
            "updatedAt": "2026-04-12T11:26:10.585Z"
        },
		{
            "id": 4,
            "title": "Rock Night Live",
            "description": "Rock Night Live",
            "category": "Concert",
            "venue": "Hyderabad Main Street",
            "city": "Hyderabad",
            "eventDate": "2026-04-27T17:30:00.000Z",
            "price": "150",
            "totalSeats": 500,
            "availableSeats": 300,
            "imageUrl": null,
            "isStatic": false,
            "userId": null,
            "createdAt": "2026-04-21T11:26:10.585Z",
            "updatedAt": "2026-04-21T11:26:10.585Z"
        },
		{
            "id": 5,
            "title": "Finals Sprts",
            "description": "Finals Sprts",
            "category": "Sports",
            "venue": "Main Street",
            "city": "Banglore",
            "eventDate": "2026-06-25T17:30:00.000Z",
            "price": "1500",
            "totalSeats": 800,
            "availableSeats": 325,
            "imageUrl": null,
            "isStatic": false,
            "userId": null,
            "createdAt": "2026-04-24T11:26:10.585Z",
            "updatedAt": "2026-04-24T11:26:10.585Z"
        }
    ],
    "pagination": {
        "total": 6,
        "page": 1,
        "limit": 12,
        "totalPages": 1
    }};

    let payload = JSON.stringify(fakeRespopnse);

    await page.route("https://api.eventhub.rahulshettyacademy.com/api/events*",
        async route => {
            // get the origional reponse for the above request
            const response = await page.request.fetch(route.request());
            await console.log("Response: "+response);

            // Using fulfill method, change the response
            // & insert the empy order payload
            await route.fulfill({
                response,
                payload,
            });
        });

    await page.locator("#nav-events").click();
    await allEvents.nth(0).waitFor();
    await expect(allEvents.nth(0)).toBeVisible();
    
    // 6 events mentioned are not displayed , 
    // the response is not getting rewritten
    //Getting the old response with 4 events 


});