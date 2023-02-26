import React, {memo, useCallback, useState, useContext } from "react";
import {Space, Table, Modal} from "antd"
function Bill(props) {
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
                <span>Xem hoá đơn</span>
                <span>Xoá</span>
            </Space>
        }
        ,

      ]
    return (
        <Modal
            centered
            className="form bill"
            open={props.isModalVisible}
            onCancel={props.onClose}
            width={500}
            title="Hoá đơn"
            footer={null}
        >
            hihi
        </Modal>
    )
}

export default memo(Bill);