import React, {memo, useState} from "react";
import Step1 from "./Step1";
import { Steps } from "antd";
function BookTicketComp(props) {
    const data = {
        name: 'Conan Movie 6'
    }
    const [step, setStep] = useState('1');

    return (
        <div className="main-content book-ticket">
            <div className="name-title">ĐẶT VÉ: {data.name}</div>
            <div className="step-content">

                {(step === '1')? <Step1/>: <></>}
            </div>
            <Steps
                current={2}
                items={[
                {
                    title: 'Bước 1',
                    description: 'Chọn suất chiếu',
                },
                {
                    title: 'Bước 2',
                    description: 'Chọn chỗ ngồi',
                },
                {
                    title: 'Bước 3',
                    description: 'Chọn dịch vụ',
                },
                {
                    title: 'Bước 4',
                    description: 'Thanh toán',
                },
                ]}
            />

        </div>
    )
}

export default memo(BookTicketComp);