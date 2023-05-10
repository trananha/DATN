import React, {memo} from "react";
import paypal from "../../utils/paypal";
import { PayPalScriptProvider, PayPalButtons } from '@paypal/react-paypal-js';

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
                onApprove={handleAcceptTicket}
            />
        </PayPalScriptProvider>
    )
}
export default memo(Paypal)