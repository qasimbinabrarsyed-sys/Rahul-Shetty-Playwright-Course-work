import {login} from '../classes/login.js';
import {eventpage} from '../classes/eventpage.js';
import {verifyevent} from '../classes/verifyevent.js';
import { matchedcard } from '../classes/matchedcard.js';
import { booking } from '../classes/booking.js';
import { bookingref } from '../classes/bookingref.js';
import { bookingdet } from '../classes/bookingdet.js';
import { seatcount } from '../classes/seatcount.js';

export class manager
{
    constructor(page)
    {
    this.page = page;
    this.loginPage = new login(this.page);
    this.eventsPage = new eventpage(this.page);
    this.verifyEventPage = new verifyevent(this.page);
    this.matchedCardInstance = new matchedcard();
    this.bookingPage = new booking(this.page);
    this.bookingRefPage = new bookingref(this.page);
    this.bookingDetPage = new bookingdet(this.page);
    this.seatCountPage = new seatcount(this.page);
    }

    getLoginPage()
    {
        return this.loginPage;
    }

    getEventsPage()
    {
        return this.eventsPage;
    }

    getVerifyEventPage()
    {
        return this.verifyEventPage;
    }   

    getMatchedCardInstance()
    {
        return this.matchedCardInstance;
    }

    getBookingPage()
    {
        return this.bookingPage;
    }

    getBookingRefPage()
    {
        return this.bookingRefPage;
    }   

    getBookingDetPage()
    {
        return this.bookingDetPage;
    }

    getSeatCountPage()
    {
        return this.seatCountPage;
    }
}