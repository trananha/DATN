import React, {memo} from "react";
import { Modal, notification } from 'antd';
function DeleteBranch({nameBranch, onClose, isModalVisible}) {
  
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
           <span className="warning">Bạn chắc chắn muốn xoá chi nhánh: {nameBranch}?</span>
           <span className="note">Khi xoá phim, mọi thông tin chi nhánh sẽ bị gỡ khỏi hệ thống</span>
        </Modal>
    )
}

export default memo(DeleteBranch)