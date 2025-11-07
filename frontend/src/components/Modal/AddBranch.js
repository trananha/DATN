import React, {memo, useContext} from "react";
import { Button, Form, Input, Modal, notification } from 'antd';
import { create_branch, edit_branch } from "../../services/BranchService";
import { UserContext } from "../UserProvider";
function AddBranch({isModalVisible, onClose, type, branch, getBranchs}) {
    const {user} = useContext(UserContext);
    const token = user.token;
    const onFinish = (data) => {
        if (data.phone_number && data.phone_number.length !== 10) {
            notification.error({message: 'Số điện thoại phải có 10 chữ số'})
        } else if (!data.phone_number.match(/^[0-9]+$/)) {
            notification.error({message: 'Số điện thoại chỉ được phép chứa chữ số'})
        } else {
            if (type === "add") {
                create_branch(data, token)
                    .then(result => {
                        if (result.isSuccess) {
                            notification.success({
                                message: 'Thêm chi nhánh thành công'
                            });
                            getBranchs();
                            onClose();
                        } 
                    });
            } else {
                edit_branch(data, token)
                    .then(result => {
                        if (result.isSuccess) {
                            notification.success({
                                message: 'Cập nhật thông tin chi nhánh thành công'
                            });
                            getBranchs();
                            onClose();
                        } 
                    });
            }

        }
    }
    return (
        <Modal
            centered
            className="form"
            open={isModalVisible}
            onCancel={onClose}
            width={600}
            title={type === 'add'? "Thêm chi nhánh": "Thông tin"}
            footer={null}
        >
           <Form
                labelCol={{span: 6}}
                className="form-add-Branch"
                onFinish={onFinish}
                initialValues={branch}
           >
                <Form.Item
                    label="Tên chi nhánh"
                    name="name"
                    rules={[
                        {
                            required: true,
                            message: 'Vui lòng nhập tên chi nhánh!'
                        }
                    ]}
                >
                    <Input placeholder="Nhập tên chi nhánh"/>
                </Form.Item>
                <Form.Item
                    label="Địa chỉ"
                    name="address"
                    rules={[
                        {
                            required: true,
                            message: 'Vui lòng nhập địa chỉ!'
                        }
                    ]}
                >
                    <Input placeholder="Nhập địa chỉ"/>
                </Form.Item>
                <Form.Item
                    label="Số điện thoại"
                    name="phone_number"
                    rules={[
                        {
                            required: true,
                            message: 'Vui lòng nhập số điện thoại!'
                        }
                    ]}
                >
                    <Input placeholder="Số điện thoại"/>
                </Form.Item>
              
                <Form.Item
                    wrapperCol={{offset: 6}}
                >
                    <Button
                        type="primary"
                        htmlType="submit"
                        
                    >
                        {type === "add"? 'THÊM CHI NHÁNH' : 'CẬP NHẬT'}
                    </Button>
                    <Button
                        type="secondary"
                        onClick={onClose}
                        className="cancel-btn"
                        
                    >
                        HỦY
                    </Button>
                </Form.Item>

           </Form>
        </Modal>
    )
}

export default memo(AddBranch);