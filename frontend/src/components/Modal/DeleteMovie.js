import React, {memo} from "react";
import { Modal, notification } from 'antd';
function DeleteMovie({nameMovie, onClose, isModalVisible}) {
  
    return (
        <Modal
            centered
            className="form confirm-modal"
            open={isModalVisible}
            onCancel={onClose}
            width={480}
            okText="XOÁ PHIM"
            cancelText="HỦY"
            //onOk={handleHi}
        >
           <span className="warning">Bạn chắc chắn muốn xoá phim: {nameMovie}?</span>
           <span className="note">Khi xoá phim, mọi thông tin của phim sẽ bị gỡ khỏi hệ thống</span>
        </Modal>
    )
}

export default memo(DeleteMovie);