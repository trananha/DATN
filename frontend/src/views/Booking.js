import React, {memo} from "react";
import BookTicketComp from "../components/BookTicket/BookTicketComp";
import Layout from "./Layout";
function Booking() {
    return (
        <Layout
            content={<BookTicketComp/>}
            active="0"
        />
    )
}

export default memo(Booking);