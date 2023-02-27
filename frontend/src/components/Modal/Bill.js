import React, {memo, useCallback, useState, useContext } from "react";
import {Space, Table, Modal} from "antd"
function Bill(props) {
    const fakeData = [
        {
          key: '1',
          stt: '1',
          seat: 'Ghế thường',
          id: 'D5',
          price: '60 000đ'
        },
        {
          key: '2',
          stt: '2',
          seat: 'Ghế VIP',
          id: 'A3',
          price: '80 000đ'
        },
      ];
      
      const columns = [
        {
          title: 'STT',
          dataIndex: 'stt',
          key: 'stt',
        },
        {
          title: 'Loại ghế',
          dataIndex: 'seat',
          key: 'seat',
        },
        {
          title: 'Mã ghế',
          dataIndex: 'id',
          key: 'id',
        },
      
        {
          title: 'Giá',
          dataIndex: 'price',
          key: 'price',
        },
   

      ]
    return (
        <Modal
            centered
            className="form bill"
            open={props.isModalVisible}
            onCancel={props.onClose}
            width={450}
            footer={null}
        >
            <div className="logo">
              <img src="/hcmut.png" alt="logo"/>
              BKU CINEMA
            </div>
            <div className="title">
              <span>ĐƠN THANH TOÁN</span>
            </div>
            <div className="content">
              <div className="info">
                <div className="guest">
                  <span className="name"><span className="key">Tên khách hàng: </span>Nguyễn Thị Thanh Mai</span>
                  <span className="phone"><span className="key">Số điện thoại: </span>0984 958 955</span>
                  
                </div>
                <div className="info-bill">
                  <span className="id"><span className="key">Mã hoá đơn: </span>242425</span>
                  <span className="date"><span className="key">Ngày: </span>09/02/2023</span>
                </div>
              </div>
              <div className="movie">
                <div className="name">Conan Movie 6</div>
                <div className="showtime">
                  <div className="branch"><span className="key">Chi nhánh: </span>Chi nhánh 1</div>
                  <div>
                    <div className="times"><span className="key">Suất chiếu: </span>Phòng chiếu 1 - 20:00</div>
                    <div className="times"><span className="key">Ngày chiếu: </span>29/03/2023</div>
                  </div>
                </div>
              </div>
              <Table 
                dataSource={fakeData} 
                columns={columns}
                pagination={false}
              />
              <div className="transaction">
                <div className="method">
                  <span className="key">Phương thức thanh toán: </span> Zalopay
                </div>
                <div className="total">
                  Total: 200 000đ
                </div>
              </div>
              <div className="thanks">Thank you for your business!</div>
            </div>
            

        </Modal>
    )
}

export default memo(Bill);