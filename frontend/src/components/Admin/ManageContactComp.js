import React, {memo, useState, useCallback, useEffect, useContext} from "react";
import {Table, Button, Space, Input, Switch} from "antd";
import ReplyContact from "../Modal/ReplyContact";
import {CheckOutlined, CloseOutlined} from "@ant-design/icons";
import { getContacts } from "../../services/ContactService";
import { UserContext } from "../UserProvider";
const {Search} = Input


function ManageContactComp () {
    const {user} = useContext(UserContext);
    const token = user.token;
    const [data, setData] = useState([]);
    const [keyword, setKeyword] = useState('');
    const [contact, setContact] = useState({});

    const [replyModalVisible, setReplyModalVisible] = useState(false);
    const handleCloseReplyModal = useCallback(() => {
        setReplyModalVisible(false);
    }, [])

    const setKey = text => {
        return text.id
    }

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
                    text.is_replied? <span>Đã phản hồi</span>
                    : <span> Chưa phản hồi</span>
                }
                {text.status}
            </Space>
        },
        {
            title: 'Hành động',
            dataIndex: 'action',
            key: 'action',
            render: (_, contact) => <Space size="middle">
                {
                    contact.is_replied? <></>
                    : <span
                    onClick={() => {
                        setContact(contact);
                        setReplyModalVisible(true);
                    }}
                >Trả lời</span>
                }
                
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
      
    ]

    const getAllContacts = () => {
        getContacts(token)
            .then(result => {
                console.log(result.data)
                if (result.isSuccess) setData(result.data)
            });
    }

    useEffect(() => {
        getAllContacts()
    }, [])

    return (
        <div className="main-content manage">
            <div className="name-title">
                <span>QUẢN LÝ LIÊN HỆ</span>
                <div className="action">
                    <Search
                        placeholder="Nhập tên chủ đề..."
                        allowClear
                        enterButton="Tìm kiếm"
                        style={{width: '240px'}}
                        onSearch={word => setKeyword(word)}
                        onPressEnter={e => setKeyword(e.target.value)}
                    />
                    <Button 
                        type="primary"
                        
                    >Xoá tất cả
                    </Button>
                </div>
            </div>
            
            <Table
                columns={columns}
                dataSource={data.filter(item => item.topic.includes(keyword))}
                clasName="table"
                rowKey={setKey}
            />
            <ReplyContact
                isModalVisible={replyModalVisible}
                onClose={handleCloseReplyModal}
                data={contact}
            />
        </div>
    )
}
export default memo(ManageContactComp);
