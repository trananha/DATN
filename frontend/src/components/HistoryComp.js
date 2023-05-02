import React, {memo, useCallback, useEffect, useState, useContext } from "react";
import {Space, Table, notification} from "antd"
import Bill from "./Modal/Bill";  
import { UserContext } from "./UserProvider";
import { cancelTicket, getTickets } from "../services/TicketService";
function HistoryComp() {
    const {user} = useContext(UserContext);
    const [data, setData] = useState([]);

    const [billVisible, setBillVisible] = useState(false);
    const [uidTicket, setUidTicket] = useState('');
    const handleCloseBill = useCallback(() => {
        setBillVisible(false);
    }, [])


    const fakeData = [
        {
          key: '1',
          id: '12535u324',
          movie: 'Movie Conan 6'
        },
      ];
    const setKey = text => {
      return text.uid
    }
    const columns = [
      {
        title: 'Ngày đặt vé',
        dataIndex: 'created_at',
        key: 'created_at',
      },
      {
        title: 'Phim',
        dataIndex: 'movie_name',
        key: 'movie_name',
        render: (_, ticket) => <span>{ticket?.showtime?.movie?.name || ""}</span>
      },
      {
        title: 'Tình trạng',
        dataIndex: 'paid',
        key: 'paid',
        render: (_, ticket) => <span>{ticket.paid? "Đã thanh toán": "Chưa thanh toán"}</span>
      },
      {
        title: 'Hành động',
        dataIndex: 'action',
        key: 'action',
        render: (_, ticket) => 
          <Space size="middle">
              <span onClick={() => {
                setUidTicket(ticket.uid)
                setBillVisible(true)
              }}>Xem hoá đơn</span>
              {
                !ticket.paid &&
                <span
                  onClick={() => handleCanCelTicket(ticket.uid) }
                >
                  Huỷ vé
                </span>
              }
          </Space>
      }
      ,

    ] 
    const getAllTickets = () => {
      getTickets(user.token)
      .then(result => {
        if (result.isSuccess) setData(result.data)
      })
    }
    const handleCanCelTicket = (uid) => {
      cancelTicket({uid}, user.token)
        .then(result => {
          if (result.isSuccess) {
            notification.success({message: 'Huỷ vé thành công'});
            getAllTickets();
          }
        })
    }


    useEffect(() => {
      getAllTickets();
    }, [])
    console.log(data)
    return (
        <div className="main-content manage">
            <div className="name-title">Lịch sử đặt vé</div>
            <Table 
              dataSource={data} 
              columns={columns} 
              rowKey={setKey}
            />;
            <Bill
                onClose={handleCloseBill}
                isModalVisible={billVisible}
                uid={uidTicket}
                token={user.token}
            />
        </div>
    )
}

export default memo(HistoryComp);