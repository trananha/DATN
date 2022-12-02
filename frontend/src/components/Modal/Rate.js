import React, {memo, useState } from "react";
import { Modal, Rate, notification } from 'antd';
import { rate } from "../../services/RateService";
function RateModal(props) {
    const [score, setScore] = useState(0);
    const desc = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10'];

    const handleRate = () => {
        console.log(score);
        if (score !== 0) {
            rate(score).then(data => {
                if (data.isSuccess) {
                    notification.success({
                        message: 'Bạn đã đánh giá phim thành công!',
                    });
                    props.onClose();
                }
                else {
                    notification.error({
                        message: 'Đánh giá phim không thành công'
                    })
                }
            })
        }
        else notification.warning({
            message: 'Bạn chưa chọn điểm đánh giá phim'
        })
        
        
    }

    return (
        <Modal
            centered
            className="rate-modal"
            open={props.isModalVisible}
            onCancel={props.onClose}
            width={480}
            okText="ĐÁNH GIÁ"
            cancelText="HỦY"
            onOk={handleRate}
        >
            <span>
                <Rate 
                    tooltips={desc} 
                    onChange={setScore} 
                    value={score}
                    count={10}
                     
                />
                {score ? <span className="ant-rate-text">{desc[score - 1]}</span> : ''}
            </span>
        </Modal>
    )
}

export default memo(RateModal);