import React, {memo, useCallback, useContext, useEffect, useState} from "react";
import Step1 from "./Step1";
import Step2 from "./Step2";
import Step3 from "./Step3";
import { Steps, Button, notification } from "antd";
import { useLocation } from "react-router-dom";
import { getShowtimesOfAMovie } from "../../services/ShowtimeService";
import { addUser, canCelUser} from "../../services/SeatService";
import { getDetailMovie } from "../../services/MoviesService";
import { UserContext } from "../UserProvider";
import { useNavigate } from "react-router-dom";

function BookTicketComp(props) {
    const navigate = useNavigate();
    const {user} = useContext(UserContext);
    const movieID = useLocation().search;
    const id = new URLSearchParams(movieID).get("id");
    const [movie, setMovie] = useState({})
    const [data, setData] = useState({
        id: id
    })
    const [seatChecked, setSeatChecked] = useState([]);
    const [step, setStep] = useState(0);

    const next = () => {
        console.log(seatChecked)
        if (seatChecked && seatChecked.length == 0) notification.warning({message: 'Vui lòng chọn ghế'})
        else setStep(step + 1)
    }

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
        setStep(step + 1)
    }, [])

    // const handleSaveSeat = () => {
    //     const submit= {
    //         showtime_uid: data.showtime.uid,
    //         seat_uid: seatChecked && seatChecked.join(',')
    //     }
    //     console.log(submit)
    //     // addUser(submit, user.token)
    //     //     .then(result => {
    //     //         if (result.isSuccess) next();
    //     //     })
    // }

    return (
        <div className="main-content book-ticket">
            <div className="name-title">Đặt vé</div>
            <div className="step-content">

                {(step === 0)? <Step1 
                    data={data}
                    chooseShowtime={handleChooseShowtime}
                    movie={movie}
                />
                :(step === 1)? <Step2 
                    data={data}
                    prev={prev}
                    seatChecked={seatChecked}
                    setSeatChecked={setSeatChecked}

                />
                :(step === 2)? <Step3 
                    data={data}
                    prev={prev}
                    seatChecked={seatChecked}
                />: <></>}
            </div>
            <div className="switch-button">
                
                {step === 1 && (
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
                {step === 1 && (
                    <Button type="primary" onClick={next}>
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