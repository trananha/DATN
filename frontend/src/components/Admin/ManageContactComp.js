import React, {memo, useState, useCallback} from "react";
import {Table, Button, Space, Input} from "antd";
import ReplyContact from "../Modal/ReplyContact";
import {CheckOutlined, CloseOutlined} from "@ant-design/icons"
const {Search} = Input


function ManageContactComp () {

    const [replyModalVisible, setReplyModalVisible] = useState(false);
    const handleCloseReplyModal = useCallback(() => {
        setReplyModalVisible(false);
    }, [])

    const columns = [
        {
            title: 'Tên người gửi',
            dataIndex: 'name',
            key: 'name',
        },
        {
            title: 'Chủ đề liên hệ',
            dataIndex: 'topic',
            key: 'topic',
        },
        {
            title: 'Tình trạng',
            dataIndex: 'status',
            key: 'status',
            render: (_, text) => <Space size="middle">
                {
                    text.status === "Đã phản hồi"? <CheckOutlined/>
                    : <CloseOutlined/>
                }
                {text.status}
            </Space>
        },
        {
            title: 'Hành động',
            dataIndex: 'action',
            key: 'action',
            render: () => <Space size="middle">
                <span
                    onClick={() => setReplyModalVisible(true)}
                >Trả lời</span>
                <span>Xoá</span>
            </Space>
        }
    ]
    const fakeData = [
        {
            key: '1',
            name: 'Lilly Sophie',
            topic: 'Vấn đề đặt vé',
            status: 'Chưa phản hồi'
        },
        {
            key: '2',
            name: 'Lilly Sophie',
            topic: 'Vấn đề đặt vé',
            status: 'Chưa phản hồi'
        },
        {
            key: '3',
            name: 'Lilly Sophie',
            topic: 'Vấn đề đặt vé',
            status: 'Đã phản hồi'
        },
        {
            key: '4',
            name: 'Lilly Sophie',
            topic: 'Vấn đề đặt vé',
            status: 'Chưa phản hồi'
        },
        {
            key: '5',
            name: 'Lilly Sophie',
            topic: 'Vấn đề đặt vé',
            status: 'Đã phản hồi'
        },
        {
            key: '6',
            name: 'Lilly Sophie',
            topic: 'Vấn đề đặt vé',
            status: 'Chưa phản hồi'
        },
        {
            key: '7',
            name: 'Lilly Sophie',
            topic: 'Vấn đề đặt vé',
            status: 'Chưa phản hồi'
        },
        {
            key: '8',
            name: 'Lilly Sophie',
            topic: 'Vấn đề đặt vé',
            status: 'Chưa phản hồi'
        },
        {
            key: '9',
            name: 'Lilly Sophie',
            topic: 'Vấn đề đặt vé',
            status: 'Chưa phản hồi'
        },
        {
            key: '10',
            name: 'Lilly Sophie',
            topic: 'Vấn đề đặt vé',
            status: 'Chưa phản hồi'
        },
        {
            key: '11',
            name: 'Lilly Sophie',
            topic: 'Vấn đề đặt vé',
            status: 'Chưa phản hồi'
        },

    ]
    return (
        <div className="main-content manage">
            <div className="name-title">
                <span>QUẢN LÝ LIÊN HỆ</span>
                <div className="action">
                    <Search
                        placeholder="Nhập tên liên hệ..."
                        allowClear
                        enterButton="Tìm kiếm"
                        style={{width: '240px'}}
                    />
                    <Button 
                        type="primary"
                        
                    >Xoá tất cả
                    </Button>
                </div>
            </div>
            
            <Table
                columns={columns}
                dataSource={fakeData}
                clasName="table"
            />
            <ReplyContact
                isModalVisible={replyModalVisible}
                onClose={handleCloseReplyModal}
            />
        </div>
    )
}
export default memo(ManageContactComp);
