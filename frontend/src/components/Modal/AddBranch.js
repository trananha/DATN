import React, {memo} from "react";
import { Button, Form, Input, Modal } from 'antd';
function AddBranch(props) {
    const onFinish = (values) => {
        const submitValues = {
            ...values,

        }
        console.log(submitValues);
    }
    return (
        <Modal
            centered
            className="form"
            open={props.isModalVisible}
            onCancel={props.onClose}
            width={600}
            title="Thêm chi nhánh"
            footer={null}
        >
           <Form
                labelCol={{span: 6}}
                className="form-add-Branch"
                onFinish={onFinish}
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
                    label="Link Google Map"
                    name="link"
                >
                    <Input placeholder="Nhập link Google Map"/>
                </Form.Item>
                <Form.Item
                    label="Số điện thoại"
                    name="phone"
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
                        THÊM CHI NHÁNH
                    </Button>
                    <Button
                        type="secondary"
                        onClick={props.onClose}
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