import React, {memo} from "react";
import { Modal } from 'antd';
function DeleteRoom({nameRoom, onClose, isModalVisible}) {
  
    return (
        <Modal
            centered
            className="form confirm-modal"
            open={isModalVisible}
            onCancel={onClose}
            width={480}
            okText="XOÁ PHÒNG CHIẾU"
            cancelText="HỦY"
        >
           <span className="warning">Bạn chắc chắn muốn xoá phòng chiếu: {nameRoom}?</span>
           <span className="note">Khi xoá phòng chiếu, mọi thông tin sẽ bị gỡ khỏi hệ thống</span>
        </Modal>
    )
}

export default memo(DeleteRoom)