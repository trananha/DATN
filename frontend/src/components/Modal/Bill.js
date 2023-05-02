import React, {memo, useCallback, useState, useEffect } from "react";
import {Space, Table, Modal} from "antd"
import { getDetailTicket } from "../../services/TicketService";
function Bill({uid,token, onClose, isModalVisible}) {
    const [data, setData] = useState({});
    const [total, setTotal] = useState(0);
      const setKey = text => {
        return text.seat.uid
      }
      const columns = [
        {
          title: 'Loại ghế',
          dataIndex: 'chair_type',
          key: 'chair_type',
          render:(_, data) => <span>{data?.seat.chair.chair_type|| ""}</span>
        },
        {
          title: 'Tên ghế',
          dataIndex: 'name',
          key: 'name',
          render:(_, data) => <span>{data?.seat?.chair?.name || ""}</span>
        },
      
        {
          title: 'Giá',
          dataIndex: 'price',
          key: 'price',
          render:(_, data) => <span>{data?.seat.chair.chair_type == 'VIP'? 4: 3} USD</span>
        },
   

      ]
    useEffect(() => {
      const submitData = {
        uid
      }
      if (uid) {

        getDetailTicket(submitData, token)
          .then(result =>{
            if (result.isSuccess) {
              setData(result.data);
              setTotal(result.data.seats.filter(item => item.seat.chair.chair_type == 'VIP').length * 4 + result.data.seats.filter(item => item.seat.chair.chair_type != 'VIP').length * 3)
            }
          })
      }
    }, [uid])
    console.log(data)
    return (
        <Modal
            centered
            className="form bill"
            open={isModalVisible}
            onCancel={onClose}
            width={450}
            footer={null}
        >
            <div className="logo">
              <img src="/logo.png" alt="logo"/>
              BKU CINEMA
            </div>
            <div className="title">
              <span>ĐƠN THANH TOÁN</span>
            </div>
            <div className="content">
              <div className="uid">
                <span className="key">Mã: </span> {data?.showtime?.uid || ""}
              </div>
              <div className="info">
                <div className="guest">
                  <span className="name"><span className="key">Tên khách hàng: </span>{(data?.user?.full_name) || ""}</span>
                  
                </div>
                <div className="info-bill">
                  <span className="date"><span className="key">Ngày: </span>{data?.created_at || ""}</span>
                  <span className="phone"><span className="key">Số điện thoại: </span>{data?.user?.phone || ""}</span>
                </div>
              </div>
              <div className="movie">
                <div className="name">{data?.showtime?.movie?.name || ""}</div>
                <div className="showtime">
                  <div className="branch"><span className="key">Chi nhánh: </span>{data?.showtime?.room?.branch?.name || ""}</div>
                  <div>
                    <div className="times"><span className="key">Suất chiếu: </span>{data?.showtime?.room?.name || ""} - {data?.showtime?.show_time || ""}</div>
                    <div className="times"><span className="key">Ngày chiếu: </span>{data?.showtime?.date || ""}</div>
                  </div>
                </div>
              </div>
              <Table 
                dataSource={data?.seats || []} 
                columns={columns}
                pagination={false}
                rowKey={setKey}
              />
              <div className="transaction">
                <div className="method">
                  <span className="key">Tình trạng: </span> {data?.paid? "Đã thanh toán": "Chưa thanh toán"} 
                </div>
                <div className="total">
                  {total } USD
                </div>
              </div>
              <div className="thanks">Thank you for your business!</div>
            </div>
            

        </Modal>
    )
}

export default memo(Bill);