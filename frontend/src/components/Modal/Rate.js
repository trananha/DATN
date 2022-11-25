import React, {memo, useState } from "react";
import { Modal, Rate, notification } from 'antd';

function RateModal(props) {
    const [valueRate, setValueRate] = useState(0);
    const desc = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10'];

    const handleRate = () => {
        props.onClose();
        notification.success({
            message: 'Bạn đã đánh giá phim thành công!',
        });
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
                    onChange={setValueRate} 
                    value={valueRate}
                    count={10}
                     
                />
                {valueRate ? <span className="ant-rate-text">{desc[valueRate - 1]}</span> : ''}
            </span>
        </Modal>
    )
}

export default memo(RateModal);