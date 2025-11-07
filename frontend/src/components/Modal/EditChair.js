import React, {memo} from "react";
import { Button, Form, Input, Modal, InputNumber, notification, Select} from 'antd';
import { editChair } from "../../services/SeatService";
import {chairType, chairStatus} from "../../utils/chair"
function EditChair({isModalVisible, onClose, chair, getAllChairs}) {
    
    const onFinish = (values) => {
        const submitValues = {
            chair_id: chair.id,
            type: values.chair_type,
            status: values.status
        }
        editChair(submitValues)
            .then(result => {
                if (result.isSuccess) {
                    notification.success({message: 'Cập nhật thông tin thành công'})
                    getAllChairs();
                }
            })
    }
    return (
        <Modal
            centered
            className="form"
            open={isModalVisible}
            onCancel={onClose}
            width={600}
            title="Thông tin ghế"
            footer={null}
        >
           <Form
                labelCol={{span: 6}}
                className="form-add-Room"
                onFinish={onFinish}
                initialValues={chair}

           >
                <Form.Item
                    label="Tên ghế"
                    name="name"

                >
                    <Input disabled/>
                </Form.Item>
                <Form.Item
                    label="Cột"
                    name="column_no"
                >
                    <InputNumber disabled/>
                </Form.Item>
                <Form.Item
                    label="Hàng"
                    name="row_no"
                >
                    <InputNumber disabled/>
                </Form.Item>
                <Form.Item
                    label="Loại ghế"
                    name="chair_type"
                    rules={[
                        {
                            required: true,
                            message: 'Vui lòng chọn loại ghế!'
                        }
                    ]}
                >
                    <Select
                        options={chairType.map(item => ({
                            value: item,
                            key: item
                        }))}
                    
                    />
                </Form.Item>
                <Form.Item
                    label="Tình trạng ghế"
                    name="status"
                    rules={[
                        {
                            required: true,
                            message: 'Vui lòng chọn tình trạng ghế!'
                        }
                    ]}
                >
                    <Select
                        options={chairStatus.map(item => ({
                            value: item,
                            key: item
                        }))}
                    
                    />
                </Form.Item>
               
                <Form.Item
                    wrapperCol={{offset: 6}}
                >
                    <Button
                        type="primary"
                        htmlType="submit"
                        
                    >
                        CẬP NHẬT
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

export default memo(EditChair);