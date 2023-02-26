import React, {memo, useCallback, useState, useContext } from "react";
import {Space, Table} from "antd"
import Bill from "./Modal/Bill";
function HistoryComp() {


    const [billVisible, setBillVisible] = useState(false);
    const [nameBill, setNameBill] = useState('');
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
      
      const columns = [
        {
          title: 'Đơn đặt vé',
          dataIndex: 'id',
          key: 'id',
        },
        {
          title: 'Phim',
          dataIndex: 'movie',
          key: 'movie',
        },
        {
          title: 'Hành động',
          dataIndex: 'action',
          key: 'action',
          render: () => 
            <Space size="middle">
                <span onClick={() => setBillVisible(true)}>Xem hoá đơn</span>
                <span>Xoá</span>
            </Space>
        }
        ,

      ]
    return (
        <div className="main-content manage">
            <div className="name-title">LỊCH SỬ ĐẶT VÉ</div>
            <Table dataSource={fakeData} columns={columns} />;
            <Bill
                onClose={handleCloseBill}
                isModalVisible={billVisible}
            />
        </div>
    )
}

export default memo(HistoryComp);