import React, {memo} from "react";
import { Modal, notification } from 'antd';
function HideModal(props) {
    const handleHide = () => {
    }
    return (
        <Modal
            centered
            className="hide-modal"
            open={props.isModalVisible}
            onCancel={props.onClose}
            width={480}
            okText="XOÁ PHIM"
            cancelText="HỦY"
            onOk={handleHide}
        >
           <span className="warning">Bạn chắc chắn muốn xoá phim?</span>
           <span className="note">Khi xoá phim, mọi thông tin của phim sẽ bị gỡ khỏi hệ thống</span>
        </Modal>
    )
}

export default memo(HideModal);