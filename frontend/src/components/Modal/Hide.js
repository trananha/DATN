import React, {memo} from "react";
import { Modal, notification } from 'antd';

function HideModal(props) {
    const handleHide = () => {
        props.onClose();
        notification.success({
            message: 'Bạn đã ẩn phim thành công!',
          });
    }
    return (
        <Modal
            centered
            className="hide-modal"
            open={props.isModalVisible}
            onCancel={props.onClose}
            width={480}
            okText="ẨN PHIM"
            cancelText="HỦY"
            onOk={handleHide}
        >
           <span className="warning">Bạn chắc chắn muốn ẩn phim?</span>
           <span className="note">Khi ẩn phim, bạn sẽ không nhìn thấy phim này trong danh sách đề xuất</span>
        </Modal>
    )
}

export default memo(HideModal);