import { test, request } from '@playwright/test';
import { manager } from '../classes/manager.js';
import variables from '../utils/Selfassignment.json' with { type: "json" };

function futureDateValue(days) {
    const date = new Date();
    date.setDate(date.getDate() + days);
    return date.toISOString().slice(0, 16); // Returns date in 'YYYY-MM-DDTHH:mm' format
}

test("Assignment", async ({browser}) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    const apiContext = await request.newContext();

    const managerInstance = new manager(page);

    //Part 1: Log in to the application
    await managerInstance.getLoginPage().loginFunction(
        variables.loginEmail,
        variables.loginPassword,
        variables.loginUrl,
        apiContext
    );
    console.log("Part 1 Done");

    //Part 2: Create a new event
    await managerInstance.getEventsPage().createEvent(
        variables.eventName,
        variables.eventDescription,
        variables.eventCity,
        variables.eventVenue,
        futureDateValue(7),
        variables.eventSeats,
        variables.eventPrice
    );
    console.log("Part 2 Done");

    //Part 3: Verify event card and seat count
    const { matchedCard, seatsBeforeBooking, seatText } = await managerInstance
        .getVerifyEventPage()
        .verifycardandseatcount(variables.eventTitle);
    console.log("Part 3 Done");

    //Part 4: Book the event
    await managerInstance.getMatchedCardInstance().matchClick(matchedCard);
    console.log("Part 4 Done");

    //Part 5: Fill booking details
    await managerInstance.getBookingPage().fillBookingDetails(
        variables.bookingName,
        variables.bookingEmail,
        variables.bookingPhone
    );
    console.log("Part 5 Done");

    //Part 6: Verify booking reference
    const bookingRef = await managerInstance.getBookingRefPage().verifyBookingReference();
    console.log("Part 6 Done");

    //Part 7: Verify booking details
    await managerInstance.getBookingDetPage().verifyBookingDetails(
        bookingRef,
        variables.bookingDetailsUrl,
        variables.eventTitle
    );
    console.log("Part 7 Done");

    //Part 8: Verify seat count after booking
    await managerInstance.getSeatCountPage().verifySeats(
        variables.eventTitle,
        seatsBeforeBooking,
        seatText
    );
    console.log("Part 8 Done");
});

