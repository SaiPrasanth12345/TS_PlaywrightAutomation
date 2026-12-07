const {test, expect} = require('@playwright/test');

// Adding test.describe to run the below Tests as per mode - parallel or Series
test.describe.configure ({mode: 'series'})

test ('Login', async ({page}) => {
    const baseURL = "https://eventhub.rahulshettyacademy.com";
    const username= "abcdddd@gmail.com";
    const passsword = "P@ssw0rd";

    await page.goto(baseURL+"/login");
    await page.getByPlaceholder("you@email.com").fill(username);
    await page.getByLabel("Password").fill(passsword);
    await page.locator("#login-btn").click();
    await expect(page.getByRole("link", {name: 'Browse Events →'})).toBeVisible();

    // Create New Event
    const currDate = new Date(Date.now());
    const day = Number(currDate.getDate()) + 5;
    let month = Number(currDate.getMonth())+ 1;
    if(Number(month) <10 ) {
        month = '0' + month;
    }
    const year = currDate.getFullYear();
    const eventDate = month+day+year
    const title = 'Party on ' + eventDate;
/*
    await page.goto(baseURL + '/admin/events');
    await page.locator("#event-title-input").fill(title);
    await page.getByPlaceholder('Describe the event…').fill(title);
    await page.getByLabel('City').fill('Chennai');
    await page.getByLabel('Venue').fill('Chennai Main Street');
    await page.getByLabel('Price ($)').fill('50');
    await page.getByLabel('Total Seats').fill('50');
    
    // Adjust the date correctly
    await page.getByLabel("Event Date & Time").pressSequentially(eventDate + "001030AM");
    await page.pause();

    await page.locator("button[type='submit']").click();
    // Taking time to get the message - so first time priting as false
    console.log("Event visible - "+ await page.getByText("Event created!").isVisible());
    await expect(page.getByText("Event created!")).toBeVisible();
    console.log("Event visible - "+ await page.getByText("Event created!").isVisible());
*/

    // Find Event
    const allEvents = page.locator("article[data-testid='event-card']");
    let seatsBeforeBooking= 0;
    let bookingRef = '0';

    await page.goto(baseURL + '/events');
    await allEvents.nth(0).waitFor();
    await expect(allEvents.nth(0)).toBeVisible();
 
    for(let i=0; i<await allEvents.count(); i++) {
        const eventName = await allEvents.nth(i).locator(" h3").textContent();
        console.log("Event Name: "+ eventName);

        if(eventName === title) {
           console.log("Event Visible: " + await allEvents.nth(i).isVisible());
           await expect(allEvents.nth(i)).toBeVisible();

           const seatsBooked = await allEvents.nth(i).locator(" p~span").textContent();
           console.log("Seats: " + seatsBooked.split(" ")[0]);
           seatsBeforeBooking = seatsBooked.split(" ")[0];
           await allEvents.nth(i).locator(" a[data-testid='book-now-btn']").click();

           // Booking
           await expect(page.locator('#ticket-count')).toContainText('1');
           await page.getByLabel("Full Name").fill("Krish");
           await page.locator("#customer-email").fill(username);
           await page.getByPlaceholder("+91 98765 43210").fill("+919876543210");
           await page.locator("button[class*='confirm-booking-btn']").click();

           await page.locator("span[class*='booking-ref']").waitFor();
           console.log("Ticket Booked: "+ await page.getByText("Your tickets are reserved.").isVisible());
           await expect(page.getByText("Your tickets are reserved.")).toBeVisible();

           bookingRef = await page.locator("span[class*='booking-ref']").textContent();
           console.log("Booking Reference: "+ bookingRef);

           break;
        }
    }

    // View Booking
    const bookings = page.locator("#booking-card");

    await page.goto(baseURL + '/bookings');
    console.log("Booking URl : "+ await page.title());
    await expect(page).toHaveTitle('EventHub — Discover & Book Events');

    await bookings.nth(0).waitFor();
    await expect(bookings.nth(0)).toBeVisible();

    for(let i=0; i<await bookings.count(); i++) {
       const bookRef=  await bookings.nth(i).locator(" span[class*='booking-ref']").textContent();
       
       if(bookRef === bookingRef) {
        await expect(bookings.nth(i).locator(" span[class*='booking-ref']")).toHaveText(bookingRef);
        await expect(bookings.nth(i).locator(" span[class*='booking-ref']")).toBeVisible();

        console.log('Event Name: '+ await bookings.nth(i).locator(" h3").textContent());
        await expect(bookings.nth(i).locator(" h3")).toHaveText(title);
        break;
       }
    }

    // validate the seats reduced
    let seatsAfterBooking= 0;
    await page.goto(baseURL + '/events');
    await allEvents.nth(0).waitFor();
    await expect(allEvents.nth(0)).toBeVisible();
 
    for(let i=0; i<await allEvents.count(); i++) {
        const eventName = await allEvents.nth(i).locator(" h3").textContent();
        console.log("Event Name: "+ eventName);

        if(eventName === title) {
           console.log("Event Visible: " + await allEvents.nth(i).isVisible());
           await expect(allEvents.nth(i)).toBeVisible();

           const seatsBooked = await allEvents.nth(i).locator(" p~span").textContent();
           console.log("Seats: " + seatsBooked.split(" ")[0]);
           seatsAfterBooking = seatsBooked.split(" ")[0];
           break;
        }
    }

    const seatsReduced =  Number(seatsBeforeBooking) - Number(seatsAfterBooking) 
    await expect(seatsReduced).toBe(1);
});