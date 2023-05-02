import React, {memo} from "react";

import routeConstants from "../../utils/routeConstants";
import { useNavigate } from "react-router-dom";
import paypal from "../../utils/paypal";
import { PayPalScriptProvider, PayPalButtons } from '@paypal/react-paypal-js';
import { createOrder, createTicket, acceptTicket } from "../../services/TicketService";

function Paypal({handleAcceptTicket, total}) {
    return (
        <PayPalScriptProvider
            options={{
                "client-id": paypal.CLIENT_ID,
                currency: paypal.CURRENCY
            }}
        >
            <PayPalButtons
                style={{ layout: 'horizontal' }}
                currency={paypal.CURRENCY}
                forceReRender={[total, paypal.CURRENCY]}
                createOrder={(data, actions) => {
                    return actions.order
                        .create({
                            purchase_units: [
                                {
                                    amount: {
                                        currency_code: paypal.CURRENCY,
                                        value: total,
                                    },
                                },
                            ],
                        })
                        .then((orderId) => {
                            // Your code here after create the order
                            return orderId;
                        });
                }}
                onCancel={() => {
                    console.log("abcccc")
                }}
                onApprove={handleAcceptTicket}
            />
        </PayPalScriptProvider>
    )
}
export default memo(Paypal)