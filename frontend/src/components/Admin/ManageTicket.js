import React, {memo, useState, useEffect, useContext, useCallback} from "react";
import {Table, Space, Input, notification} from "antd";
import { getNotAcceptTicket, acceptTicket, cancelTicket } from "../../services/TicketService";
import { UserContext } from "../UserProvider";
const {Search} = Input


function ManageTicket () {
    const {user} = useContext(UserContext);
    const [data, setData] = useState([]);
    const [keyword, setKeyword] = useState('');

    const handleAcceptTicket = (uid) => {
        const submitData = {
            uid
        }
        acceptTicket(submitData, user.token)
            .then(result => {
                if (result.isSuccess) {
                    notification.success({message: "Duyệt vé thành công"});
                    getTickets();
                }
            })
    }
    const handleCancelTicket = (uid) => {
        cancelTicket({uid}, user.token)
            .then(result => {
                if (result.isSuccess) {
                    notification.success({message: "Huỷ vé thành công"});
                    getTickets();
                }
            })
    }

    const setKey = text => {
        return text.uid
    }
    const columns = [
        {
            title: 'Mã hoá đơn',
            dataIndex: 'uid',
            key: 'uid',
        },
        {
            title: 'Tên người dùng',
            dataIndex: 'name',
            key: 'name',
            render: (_, ticket) => <span>{ticket?.user?.full_name || ""}</span>
        },
        {
            title: 'Ngày đặt',
            dataIndex: 'created_at',
            key: 'created_at',
            render: (_, ticket) => <span>{ticket?.created_at|| ""}</span>
        },
        {
            title: 'Hành động',
            dataIndex: 'action',
            key: 'action',
            render: (_, ticket) => 
            <Space
                size="middle"
            >
                <span
                    onClick={() => handleAcceptTicket(ticket.uid)}
                >Duyệt vé</span>
                <span
                    onClick={() => handleCancelTicket(ticket.uid)}
                >Huỷ vé</span>
            </Space>
        },
    ]
    const getTickets = useCallback(() => {
        getNotAcceptTicket(user.token)
            .then(result => {
                console.log(result.data)
                if (result.isSuccess) setData(result.data)
            })
    }, [user.token])
    useEffect(() => {
        getTickets()
    }, [getTickets])

    return (
        <div className="main-content manage">
            <div className="name-title">
                <span>Quản lý vé</span>
                <div className="action">
                    <Search
                        placeholder="Nhập mã vé..."
                        allowClear
                        enterButton="Tìm kiếm"
                        style={{width: '240px'}}
                        onSearch={word => setKeyword(word)}
                        onPressEnter={e => setKeyword(e.target.value)}
                    />
                </div>
            </div>
            
            <Table
                columns={columns}
                dataSource={data.filter(item => item.uid.includes(keyword))}
                clasName="table"
                rowKey={setKey}
            />
       

        </div>
    )
}
export default memo(ManageTicket);
