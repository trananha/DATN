import React, {memo, useState } from "react";
import { Modal, Rate, notification } from 'antd';
import { rate } from "../../services/ActionMovieService";
function RateModal(props) {
    const [point, setPoint] = useState(0);
    const desc = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];


    const handleRate = () => {
        const data = {
            movie_id: props.id,
            point: point
        }
        if (point !== 0) {
            rate(data).then(data => {
                if (data.isSuccess) {
                    console.log(data.data)
                    notification.success({
                        message: 'Bạn đã đánh giá phim thành công!',
                    });
                    props.getDetail(props.id);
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
                    onChange={setPoint} 
                    value={point}
                    count={10}
                     
                />
                {point ? <span className="ant-rate-text">{desc[point - 1]}</span> : ''}
            </span>
        </Modal>
    )
}

export default memo(RateModal);