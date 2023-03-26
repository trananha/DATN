import React, {memo, useCallback, useEffect, useState} from "react";
import Step1 from "./Step1";
import Step2 from "./Step2";
import Step3 from "./Step3";
import { Steps, Button } from "antd";
import { useLocation } from "react-router-dom";
import { getShowtimesOfAMovie } from "../../services/ShowtimeService";
import { getDetailMovie } from "../../services/MoviesService";
function BookTicketComp(props) {
    const movieID = useLocation().search;
    const id = new URLSearchParams(movieID).get("id");
    const [movie, setMovie] = useState({})
    const [data, setData] = useState({
        id: id
    })
    const [seats, setSeats] = useState([]);
    const [step, setStep] = useState(0);

    const next = useCallback(() => {
        setStep(step + 1)
    }, [setStep, step])

    const prev = useCallback(() => {
        setStep(step - 1)
    }, [setStep, step])
    

    useEffect(() => {
        getDetailMovie(id)
            .then(result => {
                if (result.isSuccess) {
                    setMovie(result.data)
                    
                }
            })
    }, [])

    const handleChooseShowtime = useCallback ((showtime, date) => {
        setData({
            ...data,
            date: date,
            showtime,
        })
        next();
        console.log(data)
    }, [])

    const handleSaveSeat = useCallback((seats) => {
        setSeats(seats)
    }, [])

    return (
        <div className="main-content book-ticket">
            <div className="name-title">ĐẶT VÉ</div>
            <div className="step-content">

                {(step === 0)? <Step1 
                    data={data}
                    chooseShowtime={handleChooseShowtime}
                    next={next}
                    movie={movie}
                />
                :(step === 1)? <Step2 
                    data={data}
                    saveSeat={handleSaveSeat}
                    prev={prev}

                />
                :(step === 2)? <Step3 
                    data={data}
                    prev={prev}
                    seats={seats}
                />: <></>}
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