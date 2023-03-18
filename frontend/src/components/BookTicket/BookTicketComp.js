import React, {memo, useCallback, useEffect, useState} from "react";
import Step1 from "./Step1";
import Step2 from "./Step2";
import Step3 from "./Step3";
import { Steps, Button } from "antd";
import { useLocation } from "react-router-dom";
import { getShowtimesOfAMovie } from "../../services/ShowtimeService";
function BookTicketComp(props) {
    const movieID = useLocation().search;
    const id = new URLSearchParams(movieID).get("id");
    const data = {
        name: 'Conan Movie 6',
        id: id
    }




    const [step, setStep] = useState(0);
    const handleChangeStep = useCallback((next) => {
        setStep(next);
    })
    const next = () => {
        setStep(step + 1);
    }
    const prev = () => {
        setStep(step - 1);
    }

    useEffect(() => {
        getShowtimesOfAMovie(id)
            .then(result => {
                if (result.isSuccess) console.log(result.data)
            })
    })

    

    return (
        <div className="main-content book-ticket">
            <div className="name-title">ĐẶT VÉ: {data.name}</div>
            <div className="step-content">

                {(step === 0)? <Step1 
                    data={data}
                    changeStep={handleChangeStep}
                />
                :(step === 1)? <Step2 changeStep={handleChangeStep}/>
                :(step === 2)? <Step3 changeStep={handleChangeStep}/>: <></>}
            </div>
            <div className="switch-button">
                
                {step > 0 && (
                    <Button
                        type="secondary"
                        style={{
                        margin: '0 8px',
                        }}
                        onClick={() => prev()}
                    >
                        Quay lại
                    </Button>
                )}
                {step < 2 && (
                    <Button type="primary" onClick={() => next()}>
                        Kế tiếp
                    </Button>
                )}
            </div>
            {
                (step >= 0)?
                <Steps
                    current={step}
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
                        description: 'Thanh toán',
                    },
                    ]}
                />: <></>
            }
        </div>
    )
}

export default memo(BookTicketComp);